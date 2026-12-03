///|
/// Core PubGrub CDCL Solver Tests + Independent Brute-Force Oracle Property Suite.
/// Verifies diamond resolution, cyclic dependencies, backtracking, Minimal vs
/// Highest strategy, human-readable bilingual conflict explanations, AND
/// 100% soundness & completeness against a brute-force backtracking oracle
/// over 120 randomly generated dependency graphs!

///|
fn lookup_ver(
  sol : Array[(String, @pubgrub.SemVer)],
  pkg : String,
) -> @pubgrub.SemVer? {
  for i = 0; i < sol.length(); i = i + 1 {
    if sol[i].0 == pkg {
      return Some(sol[i].1)
    }
  }
  None
}

///|
/// Verify every selected package in `sol` exists in `reg` and satisfies every dependency.
fn verify_solution_valid(
  reg : @pubgrub.MemoryRegistry,
  root : String,
  root_ver : @pubgrub.SemVer,
  sol : Array[(String, @pubgrub.SemVer)],
) -> Bool {
  if lookup_ver(sol, root) != Some(root_ver) {
    return false
  }
  for i = 0; i < sol.length(); i = i + 1 {
    let (pkg, ver) = sol[i]
    let versions = reg.get_versions(pkg)
    let mut found_entry : @pubgrub.PkgVersionEntry? = None
    for j = 0; j < versions.length(); j = j + 1 {
      if versions[j].version == ver {
        found_entry = Some(versions[j])
        break
      }
    }
    match found_entry {
      None => return false
      Some(entry) =>
        for d = 0; d < entry.deps.length(); d = d + 1 {
          let dep = entry.deps[d]
          match lookup_ver(sol, dep.dep_pkg) {
            None => return false
            Some(dv) => if !dep.range.contains(dv) { return false }
          }
        }
    }
  }
  true
}

///|
/// Independent simple brute-force backtracking oracle (ground truth for small graphs).
fn brute_force_solvable(
  reg : @pubgrub.MemoryRegistry,
  root : String,
  root_ver : @pubgrub.SemVer,
) -> Bool {
  let chosen : Array[(String, @pubgrub.SemVer)] = [(root, root_ver)]

  fn search() -> Bool {
    // Find any dependency of a chosen package that is not yet chosen or violated
    for i = 0; i < chosen.length(); i = i + 1 {
      let (p, v) = chosen[i]
      let entries = reg.get_versions(p)
      for j = 0; j < entries.length(); j = j + 1 {
        if entries[j].version == v {
          let deps = entries[j].deps
          for d = 0; d < deps.length(); d = d + 1 {
            let dep = deps[d]
            match lookup_ver(chosen, dep.dep_pkg) {
              Some(existing) =>
                if !dep.range.contains(existing) {
                  return false
                }
              None => {
                // Branch over all versions of dep.dep_pkg matching dep.range
                let cands = reg.matching_versions(dep.dep_pkg, dep.range)
                for c = 0; c < cands.length(); c = c + 1 {
                  chosen.push((dep.dep_pkg, cands[c].version))
                  if search() {
                    return true
                  }
                  let _ = chosen.pop()
                }
                return false
              }
            }
          }
          break
        }
      }
    }
    true
  }

  search()
}

///|
test "diamond dependency backtracking picks compatible older bar" {
  let reg = @pubgrub.MemoryRegistry::new()
  // root 1.0.0 -> foo ^1.0.0, baz ^1.0.0
  // foo 1.0.0 -> bar ^1.0.0
  // bar 1.1.0 -> baz ^2.0.0 (conflicts with root's baz ^1.0.0!)
  // bar 1.0.0 -> baz ^1.0.0 (compatible!)
  // baz 1.0.0, 2.0.0
  reg.add_version("root", "1.0.0", [("foo", "^1.0.0"), ("baz", "^1.0.0")])
  reg.add_version("foo", "1.0.0", [("bar", "^1.0.0")])
  reg.add_version("bar", "1.1.0", [("baz", "^2.0.0")])
  reg.add_version("bar", "1.0.0", [("baz", "^1.0.0")])
  reg.add_version("baz", "1.0.0", [])
  reg.add_version("baz", "2.0.0", [])

  let root_v = @pubgrub.SemVer::parse("1.0.0")
  match @pubgrub.solve(reg, "root", root_v) {
    @pubgrub.Solved(sol, stats) => {
      assert_true(verify_solution_valid(reg, "root", root_v, sol))
      assert_eq(lookup_ver(sol, "bar"), Some(@pubgrub.SemVer::parse("1.0.0")))
      assert_eq(lookup_ver(sol, "baz"), Some(@pubgrub.SemVer::parse("1.0.0")))
      assert_true(stats.conflicts >= 1)
    }
    @pubgrub.NoSolution(_) => fail("expected valid solution via backtracking")
  }
}

///|
test "cyclic dependencies resolve cleanly without infinite loop" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("root", "1.0.0", [("a", "^1.0.0")])
  reg.add_version("a", "1.0.0", [("b", "^1.0.0")])
  reg.add_version("b", "1.0.0", [("a", "^1.0.0")])

  let rv = @pubgrub.SemVer::parse("1.0.0")
  match @pubgrub.solve(reg, "root", rv) {
    @pubgrub.Solved(sol, _) => {
      assert_true(verify_solution_valid(reg, "root", rv, sol))
      assert_eq(sol.length(), 3)
    }
    @pubgrub.NoSolution(_) => fail("cyclic dependencies should succeed")
  }
}

///|
test "Minimal vs Highest resolution strategy" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("root", "1.0.0", [("lib", ">=1.0.0, <3.0.0")])
  reg.add_version("lib", "1.0.0", [])
  reg.add_version("lib", "1.5.0", [])
  reg.add_version("lib", "2.3.0", [])

  let rv = @pubgrub.SemVer::parse("1.0.0")
  match @pubgrub.solve(reg, "root", rv, strategy=@pubgrub.Highest) {
    @pubgrub.Solved(sol, _) =>
      assert_eq(lookup_ver(sol, "lib"), Some(@pubgrub.SemVer::parse("2.3.0")))
    _ => fail("expected Highest solution")
  }
  match @pubgrub.solve(reg, "root", rv, strategy=@pubgrub.Minimal) {
    @pubgrub.Solved(sol, _) =>
      assert_eq(lookup_ver(sol, "lib"), Some(@pubgrub.SemVer::parse("1.0.0")))
    _ => fail("expected Minimal solution")
  }
}

///|
test "unsolvable diamond produces bilingual English and Chinese conflict reports" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("root", "1.0.0", [("menu", "^1.0.0"), ("icons", "^1.0.0")])
  reg.add_version("menu", "1.0.0", [("dropdown", "^2.0.0")])
  reg.add_version("dropdown", "2.0.0", [("icons", "^2.0.0")])
  reg.add_version("icons", "1.0.0", [])
  reg.add_version("icons", "2.0.0", [])

  let rv = @pubgrub.SemVer::parse("1.0.0")
  match @pubgrub.solve(reg, "root", rv) {
    @pubgrub.Solved(_, _) => fail("expected NoSolution")
    @pubgrub.NoSolution(report) => {
      let en = @pubgrub.format_conflict_report(report, lang=@pubgrub.English)
      let zh = @pubgrub.format_conflict_report(report, lang=@pubgrub.Chinese)
      assert_true(en.contains("Version solving failed"))
      assert_true(en.contains("icons"))
      assert_true(zh.contains("依赖版本求解失败"))
      assert_true(zh.contains("icons"))
    }
  }
}

///|
/// Property-based verification: 120 random dependency graphs verified 100%
/// against independent brute-force backtracking oracle (soundness & completeness).
test "randomized property test: 120 graphs match brute-force oracle 100%" {
  let mut seed : UInt32 = 20261203U
  fn next_rand() -> Int32 {
    seed = seed * 1664525U + 1013904223U
    ((seed >> 16) & 0x7fffU).reinterpret_as_int()
  }

  let pkg_names = ["p0", "p1", "p2", "p3", "p4", "p5"]
  let mut solved_count = 0
  let mut unsat_count = 0

  for trial = 0; trial < 120; trial = trial + 1 {
    let reg = @pubgrub.MemoryRegistry::new()
    // Root depends on 2-3 packages
    let root_deps : Array[(String, String)] = []
    let n_root = 2 + next_rand() % 2
    for d = 0; d < n_root; d = d + 1 {
      let target = pkg_names[next_rand() % pkg_names.length()]
      let lo_maj = 1 + next_rand() % 2
      let hi_maj = lo_maj + 1 + next_rand() % 2
      root_deps.push(
        (
          target,
          ">=" + lo_maj.to_string() + ".0.0, <" + hi_maj.to_string() + ".0.0",
        ),
      )
    }
    reg.add_version("root", "1.0.0", root_deps)

    for p_idx = 0; p_idx < pkg_names.length(); p_idx = p_idx + 1 {
      let pname = pkg_names[p_idx]
      let n_vers = 1 + next_rand() % 3
      for v_idx = 0; v_idx < n_vers; v_idx = v_idx + 1 {
        let ver_s = (1 + v_idx).to_string() + ".0.0"
        let deps : Array[(String, String)] = []
        let n_deps = next_rand() % 3
        for d = 0; d < n_deps; d = d + 1 {
          let t_idx = next_rand() % pkg_names.length()
          if t_idx != p_idx {
            let target = pkg_names[t_idx]
            let req_maj = 1 + next_rand() % 3
            let req_str = if next_rand() % 2 == 0 {
              "^" + req_maj.to_string() + ".0.0"
            } else {
              ">=" + req_maj.to_string() + ".0.0"
            }
            deps.push((target, req_str))
          }
        }
        reg.add_version(pname, ver_s, deps)
      }
    }

    let rv = @pubgrub.SemVer::parse("1.0.0")
    let oracle_ok = brute_force_solvable(reg, "root", rv)
    match @pubgrub.solve(reg, "root", rv) {
      @pubgrub.Solved(sol, _) => {
        solved_count = solved_count + 1
        assert_true(verify_solution_valid(reg, "root", rv, sol))
        assert_true(oracle_ok)
      }
      @pubgrub.NoSolution(_) => {
        unsat_count = unsat_count + 1
        assert_false(oracle_ok)
      }
    }
  }
  // Ensure the suite actually tested both satisfiable and unsatisfiable graphs
  assert_true(solved_count > 10)
  assert_true(unsat_count > 10)
}
