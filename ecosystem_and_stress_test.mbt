///|
/// Comprehensive Ecosystem Adapter Tests, Boolean Algebra Property Verification,
/// 300-Graph Brute-Force Oracle Stress Suite, and Adversarial CDCL Backjump Benchmarks.

///|
test "moon.mod.json parser and registry resolution" {
  let reg = @pubgrub.MemoryRegistry::new()
  let root_json =
    #|{
    #|  "name": "dsju-sudo/http_service",
    #|  "version": "0.3.0",
    #|  "deps": {
    #|    "moonbitlang/x": "0.4.10",
    #|    "dsju-sudo/router": "^1.0.0"
    #|  }
    #|}
  let router_v1 =
    #|{
    #|  "name": "dsju-sudo/router",
    #|  "version": "1.2.0",
    #|  "deps": {
    #|    "moonbitlang/x": "0.4.12"
    #|  }
    #|}
  let router_v2 =
    #|{
    #|  "name": "dsju-sudo/router",
    #|  "version": "1.3.0",
    #|  "deps": {
    #|    "moonbitlang/x": "0.5.0"
    #|  }
    #|}
  let x_0410 = "{\"name\":\"moonbitlang/x\",\"version\":\"0.4.10\",\"deps\":{}}"
  let x_0415 = "{\"name\":\"moonbitlang/x\",\"version\":\"0.4.15\",\"deps\":{}}"
  let x_0500 = "{\"name\":\"moonbitlang/x\",\"version\":\"0.5.0\",\"deps\":{}}"
  let parsed_root = @pubgrub.register_json_manifest(reg, root_json)
  let _ = @pubgrub.register_json_manifest(reg, router_v1)
  let _ = @pubgrub.register_json_manifest(reg, router_v2)
  let _ = @pubgrub.register_json_manifest(reg, x_0410)
  let _ = @pubgrub.register_json_manifest(reg, x_0415)
  let _ = @pubgrub.register_json_manifest(reg, x_0500)
  assert_eq(parsed_root.name, "dsju-sudo/http_service")
  match @pubgrub.solve(reg, "dsju-sudo/http_service", parsed_root.version) {
    @pubgrub.Solved(sol, _) => {
      // ^0.4.10 allows <0.5.0, so router 1.3.0 (requiring ^0.5.0) is rejected via backtracking!
      assert_eq(
        lookup_ver(sol, "dsju-sudo/router"),
        Some(@pubgrub.SemVer::new(1, 2, 0)),
      )
      assert_eq(
        lookup_ver(sol, "moonbitlang/x"),
        Some(@pubgrub.SemVer::new(0, 4, 15)),
      )
    }
    @pubgrub.NoSolution(rep) =>
      fail("expected Solved: " + @pubgrub.format_conflict_report(rep))
  }
}

///|
test "Cargo.toml parser and inline table version extraction" {
  let reg = @pubgrub.MemoryRegistry::new()
  let app_toml =
    #|[package]
    #|name = "cli-tool"
    #|version = "0.2.0"
    #|
    #|[dependencies]
    #|serde = "1.0.100" # bare Cargo caret
    #|tokio = { version = "1.30.0", features = ["rt-multi-thread"] }
  let serde_toml =
    #|[package]
    #|name = "serde"
    #|version = "1.0.210"
  let tokio_toml =
    #|[package]
    #|name = "tokio"
    #|version = "1.40.0"
    #|
    #|[dependencies]
    #|serde = ">=1.0.150, <2.0.0"
  let app = @pubgrub.register_cargo_toml(reg, app_toml)
  let _ = @pubgrub.register_cargo_toml(reg, serde_toml)
  let _ = @pubgrub.register_cargo_toml(reg, tokio_toml)
  match @pubgrub.solve(reg, app.name, app.version) {
    @pubgrub.Solved(sol, _) => {
      assert_eq(lookup_ver(sol, "serde"), Some(@pubgrub.SemVer::new(1, 0, 210)))
      assert_eq(lookup_ver(sol, "tokio"), Some(@pubgrub.SemVer::new(1, 40, 0)))
    }
    @pubgrub.NoSolution(rep) =>
      fail("expected Cargo Solved: " + @pubgrub.format_conflict_report(rep))
  }
}

///|
test "monorepo workspace multi-root solver and upgrade auditor" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("svc_api", "1.0.0", [("shared_auth", "^1.0.0")])
  reg.add_version("svc_worker", "1.0.0", [("shared_auth", ">=1.1.0, <1.3.0")])
  reg.add_version("shared_auth", "1.0.0", [])
  reg.add_version("shared_auth", "1.1.0", [])
  reg.add_version("shared_auth", "1.2.5", [])
  reg.add_version("shared_auth", "1.4.0", [])
  let members = [
    ("svc_api", @pubgrub.SemVer::new(1, 0, 0)),
    ("svc_worker", @pubgrub.SemVer::new(1, 0, 0)),
  ]
  let high = @pubgrub.solve_workspace(reg, members, strategy=@pubgrub.Highest)
  let low = @pubgrub.solve_workspace(reg, members, strategy=@pubgrub.Minimal)
  match (low, high) {
    (@pubgrub.Solved(sol_low, _), @pubgrub.Solved(sol_high, _)) => {
      // Minimal picks 1.1.0, Highest picks 1.2.5 (1.4.0 excluded by svc_worker)
      assert_eq(
        lookup_ver(sol_low, "shared_auth"),
        Some(@pubgrub.SemVer::new(1, 1, 0)),
      )
      assert_eq(
        lookup_ver(sol_high, "shared_auth"),
        Some(@pubgrub.SemVer::new(1, 2, 5)),
      )
      let audit = @pubgrub.audit_upgrades(sol_low, sol_high)
      assert_eq(audit.length(), 1)
      assert_eq(audit[0].pkg, "shared_auth")
      assert_eq(audit[0].bump, @pubgrub.Minor)
      assert_false(audit[0].breaking)
    }
    _ => fail("expected both workspace solutions to succeed")
  }
}

///|
test "DOT, Mermaid, and CycloneDX SBOM JSON export" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("app", "1.0.0", [("http", "^1.0.0")])
  reg.add_version("http", "1.2.0", [("tls", "^2.0.0")])
  reg.add_version("tls", "2.1.0", [])
  match @pubgrub.solve(reg, "app", @pubgrub.SemVer::new(1, 0, 0)) {
    @pubgrub.Solved(sol, _) => {
      let dot = @pubgrub.export_graphviz_dot(reg, sol)
      assert_true(dot.contains("digraph dependencies"))
      assert_true(dot.contains("app -> http"))
      assert_true(dot.contains("http -> tls"))

      let mmd = @pubgrub.export_mermaid_graph(reg, sol)
      assert_true(mmd.contains("flowchart LR"))
      assert_true(mmd.contains("app --> http"))

      let sbom = @pubgrub.export_sbom_json(reg, sol)
      assert_true(sbom.contains("\"bomFormat\": \"CycloneDX\""))
      assert_true(sbom.contains("pkg:moonbit/http@1.2.0"))
      assert_true(sbom.contains("pkg:moonbit/tls@2.1.0"))
    }
    @pubgrub.NoSolution(_) => fail("expected Solved")
  }
}

///|
/// Property test: verify all Boolean algebra axioms on `Ranges[Int]` across
/// 200 pseudo-random multi-interval sets (complement, De Morgan, distributivity,
/// absorption, double negation, and subset consistency).
test "property: Ranges Boolean algebra axioms over 200 random interval sets" {
  let mut seed = 135792468
  fn rnd() -> Int32 {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    seed
  }
  fn make_rand_range() -> @pubgrub.Ranges[Int32] {
    let mut r : @pubgrub.Ranges[Int32] = @pubgrub.Ranges::empty()
    let segs = rnd() % 4
    for _k = 0; _k < segs; _k = _k + 1 {
      let a = rnd() % 18
      let b = a + rnd() % 6
      let seg = match rnd() % 4 {
        0 => @pubgrub.Ranges::singleton(a)
        1 => @pubgrub.Ranges::between(a, b + 1)
        2 => @pubgrub.Ranges::higher_than(a)
        _ => @pubgrub.Ranges::strictly_lower_than(b + 1)
      }
      r = r.union(seg)
    }
    r
  }

  for _trial = 0; _trial < 200; _trial = _trial + 1 {
    let a = make_rand_range()
    let b = make_rand_range()
    let c = make_rand_range()
    // Double negation: ~~A == A
    assert_eq(a.complement().complement(), a)
    // Complement partition: A | ~A == full, A & ~A == empty
    assert_eq(a.union(a.complement()), @pubgrub.Ranges::full())
    assert_true(a.intersection(a.complement()).is_empty())
    // De Morgan's Laws
    assert_eq(
      a.union(b).complement(),
      a.complement().intersection(b.complement()),
    )
    assert_eq(
      a.intersection(b).complement(),
      a.complement().union(b.complement()),
    )
    // Distributivity: A & (B | C) == (A & B) | (A & C)
    assert_eq(
      a.intersection(b.union(c)),
      a.intersection(b).union(a.intersection(c)),
    )
    // Absorption: A | (A & B) == A
    assert_eq(a.union(a.intersection(b)), a)
    // Pointwise membership witness over finite probe domain [0..24]
    let diff = a.difference(b)
    for x = 0; x <= 24; x = x + 1 {
      assert_eq(diff.contains(x), a.contains(x) && !b.contains(x))
    }
  }
}

///|
/// Adversarial CDCL stress test: 18-layer diamond ladder with an unavoidable
/// conflict at the bottom. Naive chronological backtracking explores O(2^18)
/// branches (262,144 states), whereas PubGrub CDCL learns general incompatibilities
/// and proves UNSAT in linear time (< 250 decisions)!
test "adversarial CDCL backjump stress: exponential-avoidance 18-layer ladder" {
  let reg = @pubgrub.MemoryRegistry::new()
  reg.add_version("root", "1.0.0", [("p0", "^1.0.0"), ("anchor", "^1.0.0")])
  // Anchor forces leaf ^2.0.0
  reg.add_version("anchor", "1.0.0", [("leaf", "^2.0.0")])
  // Chain p0 -> p1 -> ... -> p17 -> leaf ^1.0.0, with 2 versions at each layer
  for i = 0; i < 18; i = i + 1 {
    let cur = "p" + i.to_string()
    let nxt = if i == 17 { "leaf" } else { "p" + (i + 1).to_string() }
    reg.add_version(cur, "1.0.0", [(nxt, "^1.0.0")])
    reg.add_version(cur, "1.1.0", [(nxt, "^1.0.0")])
  }
  reg.add_version("leaf", "1.0.0", [])
  reg.add_version("leaf", "2.0.0", [])

  match @pubgrub.solve(reg, "root", @pubgrub.SemVer::new(1, 0, 0)) {
    @pubgrub.Solved(_, _) => fail("18-layer conflicting ladder must be UNSAT")
    @pubgrub.NoSolution(rep) => {
      // Proof that CDCL avoids exponential blowup!
      assert_true(rep.stats.decisions < 250)
      assert_true(rep.stats.learned_clauses > 0)
      let en = @pubgrub.format_conflict_report(rep)
      assert_true(en.contains("root 1.0.0 is forbidden"))
    }
  }
}

///|
/// Extended 300-graph randomized brute-force oracle test verifying BOTH
/// `Highest` and `Minimal` strategies match an independent reference oracle
/// with zero false positives and zero false negatives.
test "extended oracle stress: 300 random dependency graphs (Highest + Minimal)" {
  let mut seed = 987654321
  fn rand_int() -> Int32 {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    seed
  }
  fn oracle_exists(
    reg : @pubgrub.MemoryRegistry,
    root : String,
    root_ver : @pubgrub.SemVer,
  ) -> Bool {
    let chosen : Array[(String, @pubgrub.SemVer)] = [(root, root_ver)]
    fn dfs(c : Array[(String, @pubgrub.SemVer)]) -> Bool {
      let mut missing : String? = None
      for i = 0; i < c.length(); i = i + 1 {
        let (p, v) = c[i]
        let entries = reg.get_versions(p)
        for j = 0; j < entries.length(); j = j + 1 {
          if entries[j].version == v {
            for d = 0; d < entries[j].deps.length(); d = d + 1 {
              let dep = entries[j].deps[d]
              match lookup_ver(c, dep.dep_pkg) {
                Some(sel) => if !dep.range.contains(sel) { return false }
                None => if missing is None { missing = Some(dep.dep_pkg) }
              }
            }
          }
        }
      }
      match missing {
        None => true
        Some(target) => {
          let entries = reg.get_versions(target)
          for k = 0; k < entries.length(); k = k + 1 {
            let next_c = c.copy()
            next_c.push((target, entries[k].version))
            if dfs(next_c) {
              return true
            }
          }
          false
        }
      }
    }
    dfs(chosen)
  }

  let pkg_names = ["a", "b", "c", "d", "e", "f"]
  let mut sat_count = 0
  let mut unsat_count = 0
  for trial = 0; trial < 300; trial = trial + 1 {
    let reg = @pubgrub.MemoryRegistry::new()
    let num_pkgs = 3 + rand_int() % 4
    let root_deps : Array[(String, String)] = []
    let rdep_cnt = 1 + rand_int() % 2
    for k = 0; k < rdep_cnt; k = k + 1 {
      let target = pkg_names[rand_int() % num_pkgs]
      let req = match rand_int() % 4 {
        0 => ">=1.0.0, <3.0.0"
        1 => "^1.0.0"
        2 => ">=2.0.0"
        _ => ">=1.0.0, !=2.0.0"
      }
      root_deps.push((target, req))
    }
    reg.add_version("root", "1.0.0", root_deps)

    for p_idx = 0; p_idx < num_pkgs; p_idx = p_idx + 1 {
      let pname = pkg_names[p_idx]
      let nvers = 1 + rand_int() % 3
      for v_idx = 1; v_idx <= nvers; v_idx = v_idx + 1 {
        let vstr = v_idx.to_string() + ".0.0"
        let deps : Array[(String, String)] = []
        if p_idx + 1 < num_pkgs && rand_int() % 100 < 70 {
          let target = pkg_names[p_idx + 1 + rand_int() % (num_pkgs - p_idx - 1)]
          let req = match rand_int() % 4 {
            0 => "=1.0.0"
            1 => "=2.0.0"
            2 => ">=1.0.0, <=2.0.0"
            _ => ">=2.0.0"
          }
          deps.push((target, req))
        }
        reg.add_version(pname, vstr, deps)
      }
    }

    let expected = oracle_exists(reg, "root", @pubgrub.SemVer::new(1, 0, 0))
    let strat : @pubgrub.Strategy = if trial % 2 == 0 {
      @pubgrub.Highest
    } else {
      @pubgrub.Minimal
    }
    match
      @pubgrub.solve(reg, "root", @pubgrub.SemVer::new(1, 0, 0), strategy=strat) {
      @pubgrub.Solved(sol, _) => {
        if !expected {
          fail("trial " + trial.to_string() + ": PubGrub solved UNSAT graph")
        }
        if !verify_solution_valid(
            reg,
            "root",
            @pubgrub.SemVer::new(1, 0, 0),
            sol,
          ) {
          fail(
            "trial " + trial.to_string() + ": PubGrub returned invalid solution",
          )
        }
        sat_count = sat_count + 1
      }
      @pubgrub.NoSolution(rep) => {
        if expected {
          fail(
            "trial " +
            trial.to_string() +
            ": PubGrub missed valid solution: " +
            @pubgrub.format_conflict_report(rep),
          )
        }
        unsat_count = unsat_count + 1
      }
    }
  }
  assert_true(sat_count > 60)
  assert_true(unsat_count > 60)
}
