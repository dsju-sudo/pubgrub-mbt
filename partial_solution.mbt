///|
/// PubGrub PartialSolution:
/// Maintains the ordered trail of Decisions and Derivations, supports
/// incompatibility evaluation (Satisfied / AlmostSatisfied / Contradicted / Inconclusive),
/// satisfier lookup for CDCL conflict resolution, and non-chronological backjumping.

///|
#derive(Eq, Debug)
pub(all) enum Assignment {
  Decision(String, SemVer, Int32) // pkg, version, decision_level
  Derivation(String, Term, Int32, Int32) // pkg, term, cause_incompat_id, decision_level
}

///|
pub fn Assignment::pkg(self : Assignment) -> String {
  match self {
    Decision(p, _, _) => p
    Derivation(p, _, _, _) => p
  }
}

///|
pub fn Assignment::level(self : Assignment) -> Int32 {
  match self {
    Decision(_, _, l) => l
    Derivation(_, _, _, l) => l
  }
}

///|
pub fn Assignment::term(self : Assignment) -> Term {
  match self {
    Decision(_, v, _) => Positive(Ranges::singleton(v))
    Derivation(_, t, _, _) => t
  }
}

///|
pub fn Assignment::is_decision(self : Assignment) -> Bool {
  match self {
    Decision(_, _, _) => true
    Derivation(_, _, _, _) => false
  }
}

///|
#derive(Eq, Debug)
pub(all) enum IncompatRelation {
  RelSatisfied
  RelContradicted
  RelAlmostSatisfied(String, Term)
  RelInconclusive
}

///|
pub struct PartialSolution {
  mut assignments : Array[Assignment]
  mut decision_level : Int32
}

///|
pub fn PartialSolution::new() -> PartialSolution {
  { assignments: [], decision_level: 0, }
}

///|
/// Return the combined effective Term for `pkg` across all active assignments.
pub fn PartialSolution::current_term(
  self : PartialSolution,
  pkg : String,
) -> Term? {
  let mut acc : Term? = None
  for i = 0; i < self.assignments.length(); i = i + 1 {
    let a = self.assignments[i]
    if a.pkg() == pkg {
      acc = match acc {
        None => Some(a.term())
        Some(prev) => Some(prev.intersection(a.term()))
      }
    }
  }
  acc
}

///|
pub fn PartialSolution::has_decision(
  self : PartialSolution,
  pkg : String,
) -> Bool {
  for i = 0; i < self.assignments.length(); i = i + 1 {
    match self.assignments[i] {
      Decision(p, _, _) if p == pkg => return true
      _ => ()
    }
  }
  false
}

///|
pub fn PartialSolution::decide(
  self : PartialSolution,
  pkg : String,
  ver : SemVer,
) -> Unit {
  self.decision_level = self.decision_level + 1
  self.assignments.push(Decision(pkg, ver, self.decision_level))
}

///|
pub fn PartialSolution::add_derivation(
  self : PartialSolution,
  pkg : String,
  term : Term,
  cause_id : Int32,
) -> Unit {
  self.assignments.push(Derivation(pkg, term, cause_id, self.decision_level))
}

///|
/// Evaluate how the current PartialSolution relates to an incompatibility.
pub fn PartialSolution::relation(
  self : PartialSolution,
  incompat : Incompatibility,
) -> IncompatRelation {
  let mut unsat_pkg : String? = None
  let mut unsat_term : Term? = None
  for i = 0; i < incompat.terms.length(); i = i + 1 {
    let it = incompat.terms[i]
    let rel = match self.current_term(it.pkg) {
      None => Inconclusive
      Some(cur) => cur.relation(it.term)
    }
    match rel {
      Contradicted => return RelContradicted
      Satisfied => ()
      Inconclusive =>
        match unsat_pkg {
          None => {
            unsat_pkg = Some(it.pkg)
            unsat_term = Some(it.term)
          }
          Some(_) => return RelInconclusive
        }
    }
  }
  match (unsat_pkg, unsat_term) {
    (None, _) => RelSatisfied
    (Some(p), Some(t)) => RelAlmostSatisfied(p, t)
    _ => RelInconclusive
  }
}

///|
/// Find the earliest assignment index in `assignments` where `pkg`'s accumulated
/// term satisfies `target_term`. Returns (index, assignment).
pub fn PartialSolution::satisfier_index(
  self : PartialSolution,
  pkg : String,
  target_term : Term,
) -> Int32 {
  let mut acc : Term? = None
  for i = 0; i < self.assignments.length(); i = i + 1 {
    let a = self.assignments[i]
    if a.pkg() == pkg {
      acc = match acc {
        None => Some(a.term())
        Some(prev) => Some(prev.intersection(a.term()))
      }
      match acc {
        Some(t) if t.relation(target_term) == Satisfied => return i
        _ => ()
      }
    }
  }
  -1
}

///|
/// Non-chronologically backtrack to `target_level`, discarding all assignments
/// made at decision levels strictly greater than `target_level`.
pub fn PartialSolution::backtrack(
  self : PartialSolution,
  target_level : Int32,
) -> Unit {
  let kept : Array[Assignment] = []
  for i = 0; i < self.assignments.length(); i = i + 1 {
    if self.assignments[i].level() <= target_level {
      kept.push(self.assignments[i])
    }
  }
  self.assignments = kept
  self.decision_level = target_level
}

///|
/// Return all packages that currently have a Positive derivation but no Decision yet.
pub fn PartialSolution::undecided_positive_packages(
  self : PartialSolution,
) -> Array[(String, Ranges[SemVer])] {
  let seen : Array[String] = []
  for i = 0; i < self.assignments.length(); i = i + 1 {
    let p = self.assignments[i].pkg()
    if !seen.contains(p) {
      seen.push(p)
    }
  }
  let out : Array[(String, Ranges[SemVer])] = []
  for i = 0; i < seen.length(); i = i + 1 {
    let p = seen[i]
    if !self.has_decision(p) {
      match self.current_term(p) {
        Some(Positive(r)) => out.push((p, r))
        _ => ()
      }
    }
  }
  out
}

///|
/// Extract all decided (package, version) pairs sorted by package name.
pub fn PartialSolution::extract_decisions(
  self : PartialSolution,
) -> Array[(String, SemVer)] {
  let out : Array[(String, SemVer)] = []
  for i = 0; i < self.assignments.length(); i = i + 1 {
    match self.assignments[i] {
      Decision(p, v, _) => out.push((p, v))
      _ => ()
    }
  }
  out.sort_by(fn(a, b) { lex_cmp(a.0, b.0) })
  out
}
