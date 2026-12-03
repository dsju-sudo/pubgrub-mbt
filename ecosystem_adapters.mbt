///|
/// Real-World Ecosystem Adapters, Workspace Multi-Root Solver, Upgrade Auditor,
/// and Graph Visualization / CycloneDX-Lite SBOM Exporters.
///
/// Directly integrates `pubgrub.mbt` with:
/// - MoonBit (`moon.mod.json` / `mooncakes` index JSON)
/// - Rust Cargo (`Cargo.toml` `[dependencies]` subset)
/// - Node/npm (`package.json` `"dependencies"` subset)
/// - Monorepo multi-root workspace solving (`solve_workspace`)
/// - Graphviz DOT, Mermaid flowchart, and CycloneDX-lite SBOM JSON export

///|
#derive(Eq, Debug)
pub(all) struct ParsedManifestPkg {
  name : String
  version : SemVer
  deps : Array[(String, String)]
}

///|
#derive(Eq, Debug)
pub(all) enum SemVerBump {
  Major
  Minor
  Patch
  PreRelease
  Same
}

///|
#derive(Eq, Debug)
pub(all) struct UpgradeAuditItem {
  pkg : String
  current : SemVer
  latest : SemVer
  bump : SemVerBump
  breaking : Bool
}

///|
fn skip_ws(chars : Array[Char], idx : Int32) -> Int32 {
  let mut i = idx
  while i < chars.length() &&
        (
          chars[i] == ' ' ||
          chars[i] == '\t' ||
          chars[i] == '\n' ||
          chars[i] == '\r'
        ) {
    i = i + 1
  }
  i
}

///|
fn parse_json_string_at(
  chars : Array[Char],
  start : Int32,
) -> (String, Int32) raise SemVerError {
  let i0 = skip_ws(chars, start)
  if i0 >= chars.length() || chars[i0] != '"' {
    raise SemVerError("expected JSON string starting with '\"'")
  }
  let buf = StringBuilder()
  let mut i = i0 + 1
  while i < chars.length() {
    let c = chars[i]
    if c == '"' {
      return (buf.to_string(), i + 1)
    }
    if c == '\\' {
      i = i + 1
      if i >= chars.length() {
        raise SemVerError("unterminated escape sequence in JSON string")
      }
      match chars[i] {
        '"' => buf.write_char('"')
        '\\' => buf.write_char('\\')
        '/' => buf.write_char('/')
        'n' => buf.write_char('\n')
        'r' => buf.write_char('\r')
        't' => buf.write_char('\t')
        other => buf.write_char(other)
      }
      i = i + 1
    } else {
      buf.write_char(c)
      i = i + 1
    }
  }
  raise SemVerError("unterminated JSON string literal")
}

///|
fn skip_json_value(
  chars : Array[Char],
  start : Int32,
) -> Int32 raise SemVerError {
  let i0 = skip_ws(chars, start)
  if i0 >= chars.length() {
    raise SemVerError("unexpected end of JSON input")
  }
  let c = chars[i0]
  if c == '"' {
    let (_, next_i) = parse_json_string_at(chars, i0)
    return next_i
  }
  if c == '{' || c == '[' {
    let open = c
    let close = if c == '{' { '}' } else { ']' }
    let mut depth = 1
    let mut i = i0 + 1
    while i < chars.length() && depth > 0 {
      let ch = chars[i]
      if ch == '"' {
        let (_, next_i) = parse_json_string_at(chars, i)
        i = next_i
      } else {
        if ch == open {
          depth = depth + 1
        } else if ch == close {
          depth = depth - 1
        }
        i = i + 1
      }
    }
    if depth != 0 {
      raise SemVerError("unbalanced JSON container")
    }
    return i
  }
  let mut i = i0
  while i < chars.length() &&
        chars[i] != ',' &&
        chars[i] != '}' &&
        chars[i] != ']' &&
        chars[i] != ' ' &&
        chars[i] != '\t' &&
        chars[i] != '\n' &&
        chars[i] != '\r' {
    i = i + 1
  }
  i
}

///|
fn parse_json_string_map(
  chars : Array[Char],
  start : Int32,
) -> (Array[(String, String)], Int32) raise SemVerError {
  let mut i = skip_ws(chars, start)
  if i >= chars.length() || chars[i] != '{' {
    raise SemVerError("expected JSON object '{' for dependency map")
  }
  i = skip_ws(chars, i + 1)
  let pairs : Array[(String, String)] = []
  if i < chars.length() && chars[i] == '}' {
    return (pairs, i + 1)
  }
  while i < chars.length() {
    let (key, after_key) = parse_json_string_at(chars, i)
    let mut j = skip_ws(chars, after_key)
    if j >= chars.length() || chars[j] != ':' {
      raise SemVerError("expected ':' after key in JSON object: " + key)
    }
    j = skip_ws(chars, j + 1)
    if j < chars.length() && chars[j] == '"' {
      let (val, after_val) = parse_json_string_at(chars, j)
      pairs.push((key, val))
      i = skip_ws(chars, after_val)
    } else if j < chars.length() && chars[j] == '{' {
      // Support nested object like { "version": "^1.0.0" } or { "path": "..." }
      let (nested, after_nested) = parse_json_string_map(chars, j)
      for k = 0; k < nested.length(); k = k + 1 {
        if nested[k].0 == "version" {
          pairs.push((key, nested[k].1))
          break
        }
      }
      i = skip_ws(chars, after_nested)
    } else {
      let after_val = skip_json_value(chars, j)
      i = skip_ws(chars, after_val)
    }
    if i < chars.length() && chars[i] == ',' {
      i = skip_ws(chars, i + 1)
      continue
    }
    if i < chars.length() && chars[i] == '}' {
      return (pairs, i + 1)
    }
    raise SemVerError("expected ',' or '}' in JSON dependency object")
  }
  raise SemVerError("unterminated JSON dependency object")
}

///|
/// Parse a MoonBit `moon.mod.json` or npm `package.json` manifest string
/// into `(name, version, deps)`.
/// Automatically handles `"deps"` (MoonBit) and `"dependencies"` (npm),
/// and normalizes bare MoonBit version strings like `"0.1.2"` to `"^0.1.2"`.
pub fn parse_json_pkg_manifest(
  json_text : String,
  moon_caret_default~ : Bool = true,
) -> ParsedManifestPkg raise SemVerError {
  let chars = json_text.to_array()
  let mut i = skip_ws(chars, 0)
  if i >= chars.length() || chars[i] != '{' {
    raise SemVerError("manifest JSON must begin with '{'")
  }
  i = skip_ws(chars, i + 1)
  let mut name = ""
  let mut ver_str = ""
  let deps : Array[(String, String)] = []
  while i < chars.length() && chars[i] != '}' {
    let (key, after_key) = parse_json_string_at(chars, i)
    let mut j = skip_ws(chars, after_key)
    if j >= chars.length() || chars[j] != ':' {
      raise SemVerError("expected ':' after JSON key: " + key)
    }
    j = skip_ws(chars, j + 1)
    if key == "name" {
      let (v, next_i) = parse_json_string_at(chars, j)
      name = v
      i = skip_ws(chars, next_i)
    } else if key == "version" {
      let (v, next_i) = parse_json_string_at(chars, j)
      ver_str = v
      i = skip_ws(chars, next_i)
    } else if key == "deps" || key == "dependencies" {
      let (raw_deps, next_i) = parse_json_string_map(chars, j)
      for k = 0; k < raw_deps.length(); k = k + 1 {
        let (dep_name, raw_req) = raw_deps[k]
        let req_trim = raw_req.trim().to_owned()
        let normalized = if moon_caret_default && is_bare_semver(req_trim) {
          "^" + req_trim
        } else {
          req_trim
        }
        deps.push((dep_name, normalized))
      }
      i = skip_ws(chars, next_i)
    } else {
      let next_i = skip_json_value(chars, j)
      i = skip_ws(chars, next_i)
    }
    if i < chars.length() && chars[i] == ',' {
      i = skip_ws(chars, i + 1)
    }
  }
  if name == "" {
    raise SemVerError("JSON manifest missing required 'name' field")
  }
  if ver_str == "" {
    raise SemVerError("JSON manifest missing required 'version' field")
  }
  let version = SemVer::parse(ver_str)
  { name, version, deps, }
}

///|
fn is_bare_semver(s : String) -> Bool {
  let chars = s.to_array()
  if chars.length() == 0 {
    return false
  }
  let first = chars[0]
  first >= '0' &&
  first <= '9' &&
  !s.contains(" ") &&
  !s.contains(",") &&
  !s.contains("|") &&
  !s.contains("*")
}

///|
/// Register a `moon.mod.json` or `package.json` manifest directly into a `MemoryRegistry`.
pub fn register_json_manifest(
  registry : MemoryRegistry,
  json_text : String,
  moon_caret_default~ : Bool = true,
) -> ParsedManifestPkg raise SemVerError {
  let parsed = parse_json_pkg_manifest(json_text, moon_caret_default~)
  registry.add_version(
    parsed.name,
    Show::to_string(parsed.version),
    parsed.deps,
  )
  parsed
}

///|
fn strip_toml_comment(line : String) -> String {
  let chars = line.to_array()
  let mut in_quotes = false
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '"' {
      in_quotes = !in_quotes
    } else if chars[i] == '#' && !in_quotes {
      return String::from_array(chars[0:i]).trim().to_owned()
    }
  }
  line.trim().to_owned()
}

///|
fn unquote_toml_str(raw : String) -> String {
  let s = raw.trim().to_owned()
  let chars = s.to_array()
  if chars.length() >= 2 &&
    (
      (chars[0] == '"' && chars[chars.length() - 1] == '"') ||
      (chars[0] == '\'' && chars[chars.length() - 1] == '\'')
    ) {
    return String::from_array(chars[1:chars.length() - 1])
  }
  s
}

///|
fn extract_inline_table_version(raw : String) -> String? {
  let s = raw.trim().to_owned()
  let chars = s.to_array()
  if chars.length() < 2 || chars[0] != '{' || chars[chars.length() - 1] != '}' {
    return None
  }
  let inner = String::from_array(chars[1:chars.length() - 1])
  let parts = split_char(inner, ',')
  for i = 0; i < parts.length(); i = i + 1 {
    let p = parts[i].trim().to_owned()
    let pc = p.to_array()
    let mut eq = -1
    for j = 0; j < pc.length(); j = j + 1 {
      if pc[j] == '=' {
        eq = j
        break
      }
    }
    if eq > 0 {
      let k = String::from_array(pc[0:eq]).trim().to_owned()
      let v = String::from_array(pc[eq + 1:]).trim().to_owned()
      if k == "version" {
        return Some(unquote_toml_str(v))
      }
    }
  }
  None
}

///|
/// Parse a Rust `Cargo.toml` subset (`[package]` + `[dependencies]`)
/// into a `ParsedManifestPkg`. Supports both `serde = "1.0"` (normalized to
/// Cargo caret `^1.0`) and inline tables `tokio = { version = "1.35", features = [...] }`.
pub fn parse_cargo_toml(
  toml_text : String,
) -> ParsedManifestPkg raise SemVerError {
  let lines = split_manifest_lines(toml_text)
  let mut section = ""
  let mut name = ""
  let mut ver_str = ""
  let deps : Array[(String, String)] = []
  for i = 0; i < lines.length(); i = i + 1 {
    let line = strip_toml_comment(lines[i])
    if line == "" {
      continue
    }
    let chars = line.to_array()
    if chars[0] == '[' && chars[chars.length() - 1] == ']' {
      section = String::from_array(chars[1:chars.length() - 1])
        .trim()
        .to_owned()
      continue
    }
    let mut eq = -1
    for j = 0; j < chars.length(); j = j + 1 {
      if chars[j] == '=' {
        eq = j
        break
      }
    }
    if eq <= 0 {
      continue
    }
    let key = String::from_array(chars[0:eq]).trim().to_owned()
    let val = String::from_array(chars[eq + 1:]).trim().to_owned()
    if section == "package" {
      if key == "name" {
        name = unquote_toml_str(val)
      } else if key == "version" {
        ver_str = unquote_toml_str(val)
      }
    } else if section == "dependencies" {
      let req_opt = if val.has_prefix("{") {
        extract_inline_table_version(val)
      } else {
        Some(unquote_toml_str(val))
      }
      match req_opt {
        Some(req_raw) => {
          let req_trim = req_raw.trim().to_owned()
          let normalized = if is_bare_semver(req_trim) {
            "^" + req_trim
          } else {
            req_trim
          }
          deps.push((key, normalized))
        }
        None => ()
      }
    }
  }
  if name == "" {
    raise SemVerError("Cargo.toml missing [package] name")
  }
  if ver_str == "" {
    raise SemVerError("Cargo.toml missing [package] version")
  }
  let version = SemVer::parse(ver_str)
  { name, version, deps, }
}

///|
/// Register a `Cargo.toml` manifest directly into a `MemoryRegistry`.
pub fn register_cargo_toml(
  registry : MemoryRegistry,
  toml_text : String,
) -> ParsedManifestPkg raise SemVerError {
  let parsed = parse_cargo_toml(toml_text)
  registry.add_version(
    parsed.name,
    Show::to_string(parsed.version),
    parsed.deps,
  )
  parsed
}

///|
/// Solve a monorepo workspace with multiple root packages simultaneously,
/// ensuring all workspace members share a single consistent transitive lockfile.
/// Synthesizes a virtual root `"__workspace__@0.0.0"` depending on every member's
/// exact version, solves via PubGrub CDCL, and strips the virtual root from the result.
pub fn solve_workspace(
  registry : MemoryRegistry,
  members : Array[(String, SemVer)],
  strategy~ : Strategy = Highest,
) -> SolveResult {
  let ws_root = "__workspace__"
  let ws_ver = SemVer::new(0, 0, 0)
  let ws_deps : Array[DepConstraint] = []
  for i = 0; i < members.length(); i = i + 1 {
    let (pkg, ver) = members[i]
    ws_deps.push({ dep_pkg: pkg, range: Ranges::singleton(ver), })
  }
  registry.add_version_raw(ws_root, ws_ver, ws_deps)
  match solve(registry, ws_root, ws_ver, strategy~) {
    Solved(sol, stats) => {
      let filtered : Array[(String, SemVer)] = []
      for i = 0; i < sol.length(); i = i + 1 {
        if sol[i].0 != ws_root {
          filtered.push(sol[i])
        }
      }
      Solved(filtered, stats)
    }
    NoSolution(report) => NoSolution(report)
  }
}

///|
/// Classify the SemVer bump between two versions `old_v -> new_v`.
pub fn classify_semver_bump(old_v : SemVer, new_v : SemVer) -> SemVerBump {
  if old_v == new_v {
    Same
  } else if new_v.major != old_v.major {
    Major
  } else if new_v.minor != old_v.minor {
    Minor
  } else if new_v.patch != old_v.patch {
    Patch
  } else {
    PreRelease
  }
}

///|
/// Audit a current locked solution against the highest compatible resolution
/// from the registry, returning sorted upgrade recommendations with SemVer
/// breaking-change classification (major bump or 0.x minor bump = breaking).
pub fn audit_upgrades(
  current_lock : Array[(String, SemVer)],
  target_lock : Array[(String, SemVer)],
) -> Array[UpgradeAuditItem] {
  let items : Array[UpgradeAuditItem] = []
  for i = 0; i < current_lock.length(); i = i + 1 {
    let (pkg, cur_v) = current_lock[i]
    match find_solution_ver(target_lock, pkg) {
      Some(lat_v) =>
        if Compare::compare(lat_v, cur_v) > 0 {
          let bump = classify_semver_bump(cur_v, lat_v)
          let breaking = match bump {
            Major => true
            Minor => cur_v.major == 0
            _ => false
          }
          items.push({ pkg, current: cur_v, latest: lat_v, bump, breaking, })
        }
      None => ()
    }
  }
  items.sort_by(fn(a, b) { lex_cmp(a.pkg, b.pkg) })
  items
}

///|
fn sanitize_graph_id(name : String) -> String {
  let buf = StringBuilder()
  for ch in name {
    if (ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      (ch >= '0' && ch <= '9') ||
      ch == '_' {
      buf.write_char(ch)
    } else {
      buf.write_char('_')
    }
  }
  buf.to_string()
}

///|
/// Export a resolved dependency graph to Graphviz DOT format.
pub fn export_graphviz_dot(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  graph_name~ : String = "dependencies",
) -> String {
  let buf = StringBuilder()
  buf.write_string("digraph " + sanitize_graph_id(graph_name) + " {\n")
  buf.write_string("  rankdir=LR;\n")
  buf.write_string(
    "  node [shape=box, style=rounded, fontname=\"monospace\"];\n",
  )
  let sorted = solution.copy()
  sorted.sort_by(fn(a, b) { lex_cmp(a.0, b.0) })
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, ver) = sorted[i]
    let id = sanitize_graph_id(pkg)
    buf.write_string(
      "  " + id + " [label=\"" + pkg + "@" + Show::to_string(ver) + "\"];\n",
    )
  }
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, _) = sorted[i]
    let from_id = sanitize_graph_id(pkg)
    let deps = get_resolved_deps(registry, solution, pkg)
    for j = 0; j < deps.length(); j = j + 1 {
      let to_id = sanitize_graph_id(deps[j].dep_pkg)
      buf.write_string(
        "  " +
        from_id +
        " -> " +
        to_id +
        " [label=\"" +
        format_semver_ranges(deps[j].range) +
        "\"];\n",
      )
    }
  }
  buf.write_string("}\n")
  buf.to_string()
}

///|
/// Export a resolved dependency graph to Mermaid `flowchart LR` format.
pub fn export_mermaid_graph(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
) -> String {
  let buf = StringBuilder()
  buf.write_string("flowchart LR\n")
  let sorted = solution.copy()
  sorted.sort_by(fn(a, b) { lex_cmp(a.0, b.0) })
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, ver) = sorted[i]
    let id = sanitize_graph_id(pkg)
    buf.write_string(
      "  " + id + "[\"" + pkg + " v" + Show::to_string(ver) + "\"]\n",
    )
  }
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, _) = sorted[i]
    let from_id = sanitize_graph_id(pkg)
    let deps = get_resolved_deps(registry, solution, pkg)
    for j = 0; j < deps.length(); j = j + 1 {
      let to_id = sanitize_graph_id(deps[j].dep_pkg)
      buf.write_string("  " + from_id + " --> " + to_id + "\n")
    }
  }
  buf.to_string()
}

///|
fn sbom_json_quote(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
/// Export a CycloneDX 1.5-lite SBOM JSON document with Package URLs (`purl`)
/// and full dependency adjacency lists for supply-chain auditing.
pub fn export_sbom_json(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  ecosystem~ : String = "moonbit",
) -> String {
  let sorted = solution.copy()
  sorted.sort_by(fn(a, b) { lex_cmp(a.0, b.0) })
  let buf = StringBuilder()
  buf.write_string("{\n")
  buf.write_string("  \"bomFormat\": \"CycloneDX\",\n")
  buf.write_string("  \"specVersion\": \"1.5\",\n")
  buf.write_string("  \"components\": [\n")
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, ver) = sorted[i]
    let ver_s = Show::to_string(ver)
    let purl = "pkg:" + ecosystem + "/" + pkg + "@" + ver_s
    buf.write_string("    {\"type\":\"library\",\"name\":")
    buf.write_string(sbom_json_quote(pkg))
    buf.write_string(",\"version\":")
    buf.write_string(sbom_json_quote(ver_s))
    buf.write_string(",\"purl\":")
    buf.write_string(sbom_json_quote(purl))
    buf.write_string("}")
    if i + 1 < sorted.length() {
      buf.write_char(',')
    }
    buf.write_char('\n')
  }
  buf.write_string("  ],\n")
  buf.write_string("  \"dependencies\": [\n")
  for i = 0; i < sorted.length(); i = i + 1 {
    let (pkg, ver) = sorted[i]
    let ref_purl = "pkg:" + ecosystem + "/" + pkg + "@" + Show::to_string(ver)
    let deps = get_resolved_deps(registry, solution, pkg)
    buf.write_string("    {\"ref\":")
    buf.write_string(sbom_json_quote(ref_purl))
    buf.write_string(",\"dependsOn\":[")
    for j = 0; j < deps.length(); j = j + 1 {
      let dep_pkg = deps[j].dep_pkg
      let dep_ver = match find_solution_ver(solution, dep_pkg) {
        Some(v) => Show::to_string(v)
        None => "0.0.0"
      }
      if j > 0 {
        buf.write_char(',')
      }
      buf.write_string(
        sbom_json_quote("pkg:" + ecosystem + "/" + dep_pkg + "@" + dep_ver),
      )
    }
    buf.write_string("]}")
    if i + 1 < sorted.length() {
      buf.write_char(',')
    }
    buf.write_char('\n')
  }
  buf.write_string("  ]\n")
  buf.write_string("}\n")
  buf.to_string()
}
