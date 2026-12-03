///|
/// Conformance tests ported from classic PubGrub (Dart pub & pubgrub-rs)
/// scenarios, plus manifest parsing, lockfile diffing, dependency tree,
/// why_installed, cycle detection, and JSON API serialization.

///|
test "pubgrub-rs classic: avoiding backtracking into known-bad subgraphs (CDCL non-chronological backjump)" {
  // Classic PubGrub benchmark:
  // root -> a ^1.0.0, b ^1.0.0
  // a 1.0.0..1.5.0 all depend on c ^1.0.0
  // b 1.0.0 depends on c ^2.0.0 (conflict!)
  // PubGrub learns {a >=1.0.0, b ==1.0.0} / no valid c, proving UNSAT rapidly.
  let manifest =
    #|root@1.0.0: a ^1.0.0; b ^1.0.0
    #|a@1.0.0: c ^1.0.0
    #|a@1.1.0: c ^1.0.0
    #|a@1.2.0: c ^1.0.0
    #|a@1.3.0: c ^1.0.0
    #|a@1.4.0: c ^1.0.0
    #|b@1.0.0: c ^2.0.0
    #|c@1.0.0
    #|c@2.0.0
  let reg = @pubgrub.parse_registry_manifest(manifest)
  match @pubgrub.solve(reg, "root", @pubgrub.SemVer::parse("1.0.0")) {
    @pubgrub.NoSolution(rep) => {
      let msg = @pubgrub.format_conflict_report(rep, lang=@pubgrub.English)
      assert_true(msg.contains("c"))
    }
    @pubgrub.Solved(_, _) => fail("expected NoSolution")
  }
}

///|
test "pubgrub-rs classic: yanked/excluded version and prerelease pinning" {
  let manifest =
    #|app@0.1.0: router ^1.0.0, !=1.2.0; auth =2.0.0-rc.1
    #|router@1.0.0: http ^1.0.0
    #|router@1.1.0: http ^1.0.0
    #|router@1.2.0: http ^1.0.0
    #|auth@2.0.0-alpha.1
    #|auth@2.0.0-rc.1: http ^1.0.0
    #|http@1.3.0
  let reg = @pubgrub.parse_registry_manifest(manifest)
  let rv = @pubgrub.SemVer::parse("0.1.0")
  match @pubgrub.solve(reg, "app", rv) {
    @pubgrub.Solved(sol, _) => {
      // router 1.2.0 excluded -> must pick 1.1.0
      let mut router_v = ""
      let mut auth_v = ""
      for i = 0; i < sol.length(); i = i + 1 {
        if sol[i].0 == "router" {
          router_v = Show::to_string(sol[i].1)
        }
        if sol[i].0 == "auth" {
          auth_v = Show::to_string(sol[i].1)
        }
      }
      assert_eq(router_v, "1.1.0")
      assert_eq(auth_v, "2.0.0-rc.1")

      // Verify tree, why_installed, lockfile, and JSON serializer
      let tree = @pubgrub.format_dep_tree(reg, sol, "app")
      assert_true(tree.contains("router v1.1.0"))
      assert_true(tree.contains("http v1.3.0"))

      let paths = @pubgrub.why_installed(reg, sol, "app", "http")
      assert_eq(paths.length(), 2)

      let lock = @pubgrub.format_lockfile(reg, sol)
      assert_true(lock.contains("name = \"router\""))
      assert_true(lock.contains("version = \"1.1.0\""))

      let json = @pubgrub.solve_result_to_json(
        reg,
        "app",
        @pubgrub.Solved(sol, {
          decisions: 1,
          conflicts: 0,
          backjumps: 0,
          learned_clauses: 0,
        }),
      )
      assert_true(json.contains("\"status\":\"solved\""))
    }
    @pubgrub.NoSolution(_) => fail("expected Solved")
  }
}

///|
test "lockfile diff detects Added, Upgraded, Downgraded, and Removed" {
  let before : Array[(String, @pubgrub.SemVer)] = [
    ("alpha", @pubgrub.SemVer::parse("1.0.0")),
    ("beta", @pubgrub.SemVer::parse("2.0.0")),
    ("gamma", @pubgrub.SemVer::parse("1.5.0")),
  ]
  let after : Array[(String, @pubgrub.SemVer)] = [
    ("alpha", @pubgrub.SemVer::parse("1.2.0")),
    ("beta", @pubgrub.SemVer::parse("1.9.0")),
    ("delta", @pubgrub.SemVer::parse("0.1.0")),
  ]
  let diffs = @pubgrub.diff_solutions(before, after)
  assert_eq(diffs.length(), 4)
  assert_eq(diffs[0], {
    pkg: "alpha",
    kind: @pubgrub.Upgraded(
      @pubgrub.SemVer::parse("1.0.0"),
      @pubgrub.SemVer::parse("1.2.0"),
    ),
  })
  assert_eq(diffs[1], {
    pkg: "beta",
    kind: @pubgrub.Downgraded(
      @pubgrub.SemVer::parse("2.0.0"),
      @pubgrub.SemVer::parse("1.9.0"),
    ),
  })
  assert_eq(diffs[2], {
    pkg: "delta",
    kind: @pubgrub.Added(@pubgrub.SemVer::parse("0.1.0")),
  })
  assert_eq(diffs[3], {
    pkg: "gamma",
    kind: @pubgrub.Removed(@pubgrub.SemVer::parse("1.5.0")),
  })
}

///|
test "cycle detector identifies cyclic dependency back-edges" {
  let manifest =
    #|root@1.0.0: a ^1.0.0
    #|a@1.0.0: b ^1.0.0
    #|b@1.0.0: a ^1.0.0
  let reg = @pubgrub.parse_registry_manifest(manifest)
  match @pubgrub.solve(reg, "root", @pubgrub.SemVer::parse("1.0.0")) {
    @pubgrub.Solved(sol, _) => {
      let cycles = @pubgrub.find_cycles(reg, sol, "root")
      assert_eq(cycles.length(), 1)
      assert_eq(cycles[0], ("b", "a"))
      let tree = @pubgrub.format_dep_tree(reg, sol, "root")
      assert_true(tree.contains("(*)"))
    }
    _ => fail("expected Solved")
  }
}
