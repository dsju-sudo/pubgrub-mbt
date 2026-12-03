///|
/// Dependency Graph Analytics:
/// - `format_dep_tree`: Cargo-style ASCII dependency tree with cycle markers (`(*)`)
/// - `why_installed`: Reverse-dependency chains explaining why any transitive package is pulled in
/// - `find_cycles`: Detects all cyclic dependency edges in a resolved solution
/// - `solution_to_json`: Structured JSON output for CI & Wasm/JS Playground

///|
fn find_solution_ver(
  solution : Array[(String, SemVer)],
  pkg : String,
) -> SemVer? {
  for i = 0; i < solution.length(); i = i + 1 {
    if solution[i].0 == pkg {
      return Some(solution[i].1)
    }
  }
  None
}

///|
fn get_resolved_deps(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  pkg : String,
) -> Array[DepConstraint] {
  match find_solution_ver(solution, pkg) {
    None => []
    Some(ver) => {
      let entries = registry.get_versions(pkg)
      for i = 0; i < entries.length(); i = i + 1 {
        if entries[i].version == ver {
          return entries[i].deps
        }
      }
      []
    }
  }
}

///|
/// Render an ASCII dependency tree starting from `root_pkg` (like `cargo tree`).
pub fn format_dep_tree(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  root_pkg : String,
) -> String {
  let buf = StringBuilder()

  fn walk(
    pkg : String,
    prefix : String,
    is_last : Bool,
    is_root : Bool,
    stack : Array[String],
  ) -> Unit {
    let ver_str = match find_solution_ver(solution, pkg) {
      Some(v) => Show::to_string(v)
      None => "?"
    }
    let cyclic = stack.contains(pkg)
    if is_root {
      buf.write_string(pkg + " v" + ver_str + "\n")
    } else {
      let branch = if is_last { "└── " } else { "├── " }
      let suffix = if cyclic { " (*)" } else { "" }
      buf.write_string(prefix + branch + pkg + " v" + ver_str + suffix + "\n")
    }
    if cyclic {
      return
    }
    let deps = get_resolved_deps(registry, solution, pkg)
    let next_stack = stack.copy()
    next_stack.push(pkg)
    let child_prefix = if is_root {
      ""
    } else if is_last {
      prefix + "    "
    } else {
      prefix + "│   "
    }
    for i = 0; i < deps.length(); i = i + 1 {
      walk(
        deps[i].dep_pkg,
        child_prefix,
        i == deps.length() - 1,
        false,
        next_stack,
      )
    }
  }

  walk(root_pkg, "", true, true, [])
  buf.to_string()
}

///|
/// Return all simple dependency paths from `root_pkg` to `target_pkg` ("why is X installed?").
pub fn why_installed(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  root_pkg : String,
  target_pkg : String,
) -> Array[Array[String]] {
  let paths : Array[Array[String]] = []

  fn dfs(cur : String, trail : Array[String]) -> Unit {
    if cur == target_pkg {
      paths.push(trail.copy())
      return
    }
    let deps = get_resolved_deps(registry, solution, cur)
    for i = 0; i < deps.length(); i = i + 1 {
      let nxt = deps[i].dep_pkg
      if !trail.contains(nxt) {
        let next_trail = trail.copy()
        next_trail.push(nxt)
        dfs(nxt, next_trail)
      }
    }
  }

  dfs(root_pkg, [root_pkg])
  paths
}

///|
/// Detect cyclic dependency back-edges `(from_pkg, to_pkg)` reachable from `root_pkg`.
pub fn find_cycles(
  registry : MemoryRegistry,
  solution : Array[(String, SemVer)],
  root_pkg : String,
) -> Array[(String, String)] {
  let cycles : Array[(String, String)] = []
  let visited : Array[String] = []

  fn dfs(cur : String, stack : Array[String]) -> Unit {
    let deps = get_resolved_deps(registry, solution, cur)
    for i = 0; i < deps.length(); i = i + 1 {
      let nxt = deps[i].dep_pkg
      if stack.contains(nxt) {
        cycles.push((cur, nxt))
      } else if !visited.contains(nxt) {
        visited.push(nxt)
        let ns = stack.copy()
        ns.push(nxt)
        dfs(nxt, ns)
      }
    }
  }

  visited.push(root_pkg)
  dfs(root_pkg, [root_pkg])
  cycles
}

///|
fn json_esc(s : String) -> String {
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
/// Serialize a `SolveResult` (Solved or NoSolution with bilingual conflict report) to JSON.
pub fn solve_result_to_json(
  registry : MemoryRegistry,
  root_pkg : String,
  result : SolveResult,
) -> String {
  match result {
    Solved(sol, stats) => {
      let buf = StringBuilder()
      buf.write_string("{\"status\":\"solved\",\"packages\":[")
      for i = 0; i < sol.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(',')
        }
        buf.write_string(
          "{\"name\":" +
          json_esc(sol[i].0) +
          ",\"version\":" +
          json_esc(Show::to_string(sol[i].1)) +
          "}",
        )
      }
      buf.write_string("],\"stats\":{\"decisions\":")
      buf.write_string(stats.decisions.to_string())
      buf.write_string(",\"conflicts\":")
      buf.write_string(stats.conflicts.to_string())
      buf.write_string(",\"backjumps\":")
      buf.write_string(stats.backjumps.to_string())
      buf.write_string(",\"learnedClauses\":")
      buf.write_string(stats.learned_clauses.to_string())
      buf.write_string("},\"tree\":")
      buf.write_string(json_esc(format_dep_tree(registry, sol, root_pkg)))
      buf.write_string(",\"lockfile\":")
      buf.write_string(json_esc(format_lockfile(registry, sol)))
      buf.write_string("}")
      buf.to_string()
    }
    NoSolution(report) => {
      let en = format_conflict_report(report, lang=English)
      let zh = format_conflict_report(report, lang=Chinese)
      "{\"status\":\"conflict\",\"stats\":{\"decisions\":" +
      report.stats.decisions.to_string() +
      ",\"conflicts\":" +
      report.stats.conflicts.to_string() +
      ",\"backjumps\":" +
      report.stats.backjumps.to_string() +
      ",\"learnedClauses\":" +
      report.stats.learned_clauses.to_string() +
      "},\"reportEn\":" +
      json_esc(en) +
      ",\"reportZh\":" +
      json_esc(zh) +
      "}"
    }
  }
}
