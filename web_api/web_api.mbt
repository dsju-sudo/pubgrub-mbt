///|
/// Compiled JS/Wasm Browser Playground Bridge for `pubgrub.mbt`.

///|
fn esc_json(s : String) -> String {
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
/// Parse a registry manifest, solve dependencies from (root_pkg, root_ver)
/// using either "highest" or "minimal" strategy, and return full JSON output.
pub fn solve_manifest_json(
  manifest_text : String,
  root_pkg : String,
  root_ver : String,
  strategy_name : String,
) -> String {
  try {
    let reg = @pubgrub.parse_registry_manifest(manifest_text)
    let rv = @pubgrub.SemVer::parse(root_ver)
    let strat : @pubgrub.Strategy = if strategy_name == "minimal" {
      @pubgrub.Minimal
    } else {
      @pubgrub.Highest
    }
    let result = @pubgrub.solve(reg, root_pkg, rv, strategy=strat)
    @pubgrub.solve_result_to_json(reg, root_pkg, result)
  } catch {
    err =>
      "{\"status\":\"error\",\"error\":" + esc_json(Show::to_string(err)) + "}"
  }
}
