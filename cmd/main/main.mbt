///|
/// pubgrub.mbt CLI Showcase:
/// Demonstrates SemVer 2.0 dependency solving, diamond backtracking,
/// ASCII dependency tree, TOML lockfile generation, and bilingual conflict
/// derivation tree reporting.
fn main {
  println("============================================================")
  println("  pubgrub.mbt — Pure-MoonBit PubGrub CDCL Version Solver")
  println("============================================================")

  // 1. Diamond dependency backtracking scenario
  let solvable_manifest =
    #|my_app@1.0.0: web_framework ^2.0.0; crypto ^1.0.0
    #|web_framework@2.0.0: http_core ^1.0.0
    #|http_core@1.2.0: crypto ^2.0.0
    #|http_core@1.1.0: crypto ^1.0.0
    #|crypto@1.4.2
    #|crypto@2.0.0
  try {
    let reg = @pubgrub.parse_registry_manifest(solvable_manifest)
    let root_v = @pubgrub.SemVer::parse("1.0.0")
    println("\n[Case 1] Diamond Backtracking Resolution (my_app@1.0.0):")
    match @pubgrub.solve(reg, "my_app", root_v) {
      @pubgrub.Solved(sol, stats) => {
        println(
          "  Solved! decisions=" +
          stats.decisions.to_string() +
          ", conflicts=" +
          stats.conflicts.to_string() +
          ", backjumps=" +
          stats.backjumps.to_string(),
        )
        println("\n  Dependency Tree:")
        println(@pubgrub.format_dep_tree(reg, sol, "my_app"))
      }
      @pubgrub.NoSolution(rep) =>
        println(@pubgrub.format_conflict_report(rep, lang=@pubgrub.English))
    }

    // 2. Unsolvable transitive conflict with bilingual derivation explanation
    let conflict_manifest =
      #|my_app@1.0.0: menu ^1.0.0; icons ^1.0.0
      #|menu@1.0.0: dropdown ^2.0.0
      #|dropdown@2.0.0: icons ^2.0.0
      #|icons@1.0.0
      #|icons@2.0.0
    let reg2 = @pubgrub.parse_registry_manifest(conflict_manifest)
    println(
      "[Case 2] Unsolvable Transitive Conflict (Bilingual Derivation Tree):",
    )
    match @pubgrub.solve(reg2, "my_app", root_v) {
      @pubgrub.Solved(_, _) => println("Unexpected solution")
      @pubgrub.NoSolution(rep) => {
        println(@pubgrub.format_conflict_report(rep, lang=@pubgrub.English))
        println(@pubgrub.format_conflict_report(rep, lang=@pubgrub.Chinese))
      }
    }
  } catch {
    err => println("Error: " + Show::to_string(err))
  }
}
