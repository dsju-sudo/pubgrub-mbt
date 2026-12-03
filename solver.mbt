///|
/// Full Natalie Weizenbaum PubGrub CDCL Version Solver.
/// Implements unit propagation, conflict resolution with non-chronological
/// backjumping, MRV package prioritization, dependency-range coalescing,
/// and supports both `Highest` (standard) and `Minimal` (MVS-like) strategies.

///|
#derive(Eq, Debug)
pub(all) enum Strategy {
  Highest
  Minimal
}

///|
#derive(Eq, Debug)
pub(all) struct DepConstraint {
  dep_pkg : String
  range : Ranges[SemVer]
}

///|
#derive(Eq, Debug)
pub(all) struct PkgVersionEntry {
  version : SemVer
  deps : Array[DepConstraint]
}

///|
pub struct MemoryRegistry {
  packages : Array[(String, Array[PkgVersionEntry])]
}

///|
pub fn MemoryRegistry::new() -> MemoryRegistry {
  { packages: [], }
}

///|
/// Register a package version and its dependency constraints (using SemVer range strings).
pub fn MemoryRegistry::add_version(
  self : MemoryRegistry,
  pkg : String,
  ver_str : String,
  deps : Array[(String, String)],
) -> Unit raise SemVerError {
  let version = SemVer::parse(ver_str)
  let parsed_deps : Array[DepConstraint] = []
  for i = 0; i < deps.length(); i = i + 1 {
    parsed_deps.push({
      dep_pkg: deps[i].0,
      range: parse_semver_range(deps[i].1),
    })
  }
  self.add_version_raw(pkg, version, parsed_deps)
}

///|
pub fn MemoryRegistry::add_version_raw(
  self : MemoryRegistry,
  pkg : String,
  version : SemVer,
  deps : Array[DepConstraint],
) -> Unit {
  for i = 0; i < self.packages.length(); i = i + 1 {
    if self.packages[i].0 == pkg {
      let entries = self.packages[i].1
      for j = 0; j < entries.length(); j = j + 1 {
        if entries[j].version == version {
          entries[j] = { version, deps, }
          return
        }
      }
      entries.push({ version, deps, })
      entries.sort_by(fn(a, b) { Compare::compare(a.version, b.version) })
      return
    }
  }
  self.packages.push((pkg, [{ version, deps, }]))
}

///|
pub fn MemoryRegistry::get_versions(
  self : MemoryRegistry,
  pkg : String,
) -> Array[PkgVersionEntry] {
  for i = 0; i < self.packages.length(); i = i + 1 {
    if self.packages[i].0 == pkg {
      return self.packages[i].1
    }
  }
  []
}

///|
pub fn MemoryRegistry::matching_versions(
  self : MemoryRegistry,
  pkg : String,
  range : Ranges[SemVer],
) -> Array[PkgVersionEntry] {
  let all = self.get_versions(pkg)
  let out : Array[PkgVersionEntry] = []
  for i = 0; i < all.length(); i = i + 1 {
    if range.contains(all[i].version) {
      out.push(all[i])
    }
  }
  out
}

///|
#derive(Eq, Debug)
pub(all) struct SolveStats {
  decisions : Int32
  conflicts : Int32
  backjumps : Int32
  learned_clauses : Int32
}

///|
pub struct ConflictReport {
  root_incompat_id : Int32
  store : IncompatStore
  stats : SolveStats
}

///|
pub(all) enum SolveResult {
  Solved(Array[(String, SemVer)], SolveStats)
  NoSolution(ConflictReport)
}

///|
/// Core PubGrub CDCL conflict resolution algorithm:
/// Resolves `start_incompat_id` backwards through the PartialSolution until
/// we either derive a root failure (unsolvable) or a clause with at most one
/// term satisfied at the current decision level, then backjumps to
/// `previous_satisfier_level`.
fn resolve_conflict(
  sol : PartialSolution,
  store : IncompatStore,
  root : String,
  start_incompat_id : Int32,
) -> Int32? {
  let mut cur_id = start_incompat_id
  while true {
    let cur = store.get(cur_id)
    if cur.is_failure(root) {
      return None
    }
    // Find the term whose satisfier appears LATEST in the assignment trail
    let mut most_recent_pkg = ""
    let mut most_recent_term : Term = Positive(Ranges::empty())
    let mut most_recent_idx = -1
    let mut prev_level = 1

    for i = 0; i < cur.terms.length(); i = i + 1 {
      let it = cur.terms[i]
      let idx = sol.satisfier_index(it.pkg, it.term)
      if idx > most_recent_idx {
        if most_recent_idx >= 0 {
          let lvl = sol.assignments[most_recent_idx].level()
          if lvl > prev_level {
            prev_level = lvl
          }
        }
        most_recent_idx = idx
        most_recent_pkg = it.pkg
        most_recent_term = it.term
      } else if idx >= 0 {
        let lvl = sol.assignments[idx].level()
        if lvl > prev_level {
          prev_level = lvl
        }
      }
    }

    if most_recent_idx < 0 {
      return None
    }
    let satisfier = sol.assignments[most_recent_idx]
    let satisfier_level = satisfier.level()

    // Check if an earlier assignment of `most_recent_pkg` also contributed to satisfying `most_recent_term`
    // (only relevant if difference = term \ satisfier.term is non-empty)
    let diff = most_recent_term.intersection(satisfier.term().negate())
    if !diff.is_empty() {
      // Find earliest assignment satisfying the remainder
      let rem_idx = sol.satisfier_index(most_recent_pkg, most_recent_term)
      if rem_idx >= 0 && rem_idx < most_recent_idx {
        let lvl = sol.assignments[rem_idx].level()
        if lvl > prev_level {
          prev_level = lvl
        }
      }
    }

    // Stop resolving if satisfier is a Decision OR previous satisfier is at an earlier decision level
    if satisfier.is_decision() || prev_level < satisfier_level {
      sol.backtrack(prev_level)
      return Some(cur_id)
    }

    // Otherwise satisfier is a Derivation at the current decision level: resolve with its cause!
    match satisfier {
      Derivation(_, _, cause_id, _) => {
        // Compute difference between incompatibility's term and satisfier's term
        // Standard PubGrub resolution along `most_recent_pkg`
        let next_id = store.resolve_pair(cur_id, cause_id, most_recent_pkg)
        if next_id == cur_id {
          sol.backtrack(
            if satisfier_level > 1 {
              satisfier_level - 1
            } else {
              1
            },
          )
          return Some(cur_id)
        }
        cur_id = next_id
      }
      Decision(_, _, _) => {
        sol.backtrack(prev_level)
        return Some(cur_id)
      }
    }
  }
  None
}

///|
fn entry_has_exact_dep(
  entry : PkgVersionEntry,
  dep_pkg : String,
  dep_range : Ranges[SemVer],
) -> Bool {
  for i = 0; i < entry.deps.length(); i = i + 1 {
    if entry.deps[i].dep_pkg == dep_pkg && entry.deps[i].range == dep_range {
      return true
    }
  }
  false
}

///|
/// PubGrub Version-Range Generalization:
/// Expands a single picked version into the widest contiguous interval
/// `[lo, hi]` of versions in the registry that share the exact same
/// `(dep_pkg, dep_range)` dependency constraint. This collapses redundant
/// branches and prevents exponential blowup on deep multi-version ladders.
fn generalize_dep_range(
  registry : MemoryRegistry,
  pkg : String,
  picked_ver : SemVer,
  dep : DepConstraint,
) -> Ranges[SemVer] {
  let all_vers = registry.get_versions(pkg)
  let mut idx = -1
  for i = 0; i < all_vers.length(); i = i + 1 {
    if all_vers[i].version == picked_ver {
      idx = i
      break
    }
  }
  if idx < 0 {
    return Ranges::singleton(picked_ver)
  }
  let mut lo = idx
  while lo > 0 && entry_has_exact_dep(all_vers[lo - 1], dep.dep_pkg, dep.range) {
    lo = lo - 1
  }
  let mut hi = idx
  while hi + 1 < all_vers.length() &&
        entry_has_exact_dep(all_vers[hi + 1], dep.dep_pkg, dep.range) {
    hi = hi + 1
  }
  if lo == hi {
    Ranges::singleton(picked_ver)
  } else {
    Ranges::from_bounds(
      Included(all_vers[lo].version),
      Included(all_vers[hi].version),
    )
  }
}

///|
/// Solve dependency graph starting from `(root_pkg, root_ver)` using PubGrub CDCL.
pub fn solve(
  registry : MemoryRegistry,
  root_pkg : String,
  root_ver : SemVer,
  strategy~ : Strategy = Highest,
) -> SolveResult {
  let store = IncompatStore::new()
  let sol = PartialSolution::new()

  let mut decisions = 0
  let mut conflicts = 0
  let mut backjumps = 0
  let mut learned = 0

  // Seed root incompatibility: { not root==root_ver }
  let _ = store.add_not_root(root_pkg, root_ver)
  let changed : Array[String] = [root_pkg]

  // Track which (pkg, ver) dependencies have already been added to store
  let added_deps : Array[String] = []

  while true {
    // 1. Unit Propagation Loop
    while changed.length() > 0 {
      let pkg = changed.pop().unwrap()
      let mut i = store.len() - 1
      while i >= 0 {
        let incompat = store.get(i)
        if incompat.get_term(pkg) is Some(_) {
          match sol.relation(incompat) {
            RelSatisfied => {
              conflicts = conflicts + 1
              let prev_lvl = sol.decision_level
              match resolve_conflict(sol, store, root_pkg, incompat.id) {
                None =>
                  return NoSolution({
                    root_incompat_id: store.len() - 1,
                    store,
                    stats: {
                      decisions,
                      conflicts,
                      backjumps,
                      learned_clauses: learned,
                    },
                  })
                Some(learned_id) => {
                  learned = learned + 1
                  if sol.decision_level < prev_lvl {
                    backjumps = backjumps + 1
                  }
                  let learned_inc = store.get(learned_id)
                  // Immediately derive from the newly learned almost-satisfied clause
                  match sol.relation(learned_inc) {
                    RelAlmostSatisfied(u_pkg, u_term) => {
                      sol.add_derivation(u_pkg, u_term.negate(), learned_id)
                      changed.clear()
                      changed.push(u_pkg)
                      break
                    }
                    RelSatisfied =>
                      // Propagate again on the same learned clause
                      if learned_inc.is_failure(root_pkg) {
                        return NoSolution({
                          root_incompat_id: learned_id,
                          store,
                          stats: {
                            decisions,
                            conflicts,
                            backjumps,
                            learned_clauses: learned,
                          },
                        })
                      } else {
                        changed.clear()
                        changed.push(learned_inc.terms[0].pkg)
                        break
                      }
                    _ => {
                      changed.clear()
                      for t = 0; t < learned_inc.terms.length(); t = t + 1 {
                        changed.push(learned_inc.terms[t].pkg)
                      }
                      break
                    }
                  }
                }
              }
            }
            RelAlmostSatisfied(u_pkg, u_term) => {
              sol.add_derivation(u_pkg, u_term.negate(), incompat.id)
              if !changed.contains(u_pkg) {
                changed.push(u_pkg)
              }
            }
            _ => ()
          }
        }
        i = i - 1
      }
    }

    // 2. Decision Making (MRV heuristic: pick undecided positive package with fewest candidate versions)
    let undecided = sol.undecided_positive_packages()
    if undecided.length() == 0 {
      return Solved(sol.extract_decisions(), {
        decisions,
        conflicts,
        backjumps,
        learned_clauses: learned,
      })
    }

    let mut chosen_pkg = ""
    let mut chosen_range : Ranges[SemVer] = Ranges::empty()
    let mut chosen_candidates : Array[PkgVersionEntry] = []
    let mut best_count = 2147483647

    for i = 0; i < undecided.length(); i = i + 1 {
      let (p, r) = undecided[i]
      let cands = registry.matching_versions(p, r)
      if cands.length() < best_count {
        best_count = cands.length()
        chosen_pkg = p
        chosen_range = r
        chosen_candidates = cands
      }
    }

    // No matching version exists in registry -> add NoVersions incompatibility & propagate!
    if chosen_candidates.length() == 0 {
      let _ = store.add_no_versions(chosen_pkg, chosen_range)
      changed.push(chosen_pkg)
      continue
    }

    let picked = match strategy {
      Highest => chosen_candidates[chosen_candidates.length() - 1]
      Minimal => chosen_candidates[0]
    }
    let key = chosen_pkg + "@" + Show::to_string(picked.version)

    // Register dependencies of picked version with PubGrub version-range generalization
    let mut conflict_added = false
    if !added_deps.contains(key) {
      added_deps.push(key)
      for d = 0; d < picked.deps.length(); d = d + 1 {
        let dep = picked.deps[d]
        let p_range = generalize_dep_range(
          registry,
          chosen_pkg,
          picked.version,
          dep,
        )
        let dep_inc_id = store.add_dependency(
          chosen_pkg,
          p_range,
          dep.dep_pkg,
          dep.range,
        )
        let dep_inc = store.get(dep_inc_id)
        if sol.relation(dep_inc) == RelSatisfied {
          conflict_added = true
        }
      }
    }

    if conflict_added {
      changed.push(chosen_pkg)
    } else {
      decisions = decisions + 1
      sol.decide(chosen_pkg, picked.version)
      changed.push(chosen_pkg)
    }
  }
  Solved([], { decisions, conflicts, backjumps, learned_clauses: learned, })
}
