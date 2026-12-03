///|
/// PubGrub Term Algebra (`Positive(Ranges[SemVer])` / `Negative(Ranges[SemVer])`)
/// and Set-Relation Predicates (`Satisfied`, `Contradicted`, `Inconclusive`).

///|
#derive(Eq, Debug)
pub(all) enum Term {
  Positive(Ranges[SemVer])
  Negative(Ranges[SemVer])
}

///|
#derive(Eq, Debug)
pub(all) enum SetRelation {
  Satisfied
  Contradicted
  Inconclusive
}

///|
pub fn Term::negate(self : Term) -> Term {
  match self {
    Positive(r) => Negative(r)
    Negative(r) => Positive(r)
  }
}

///|
pub fn Term::is_positive(self : Term) -> Bool {
  match self {
    Positive(_) => true
    Negative(_) => false
  }
}

///|
/// Only `Positive(∅)` is unsatisfiable ("must be selected AND in empty range").
/// `Negative(full)` is satisfiable ("package is not selected").
pub fn Term::is_empty(self : Term) -> Bool {
  match self {
    Positive(r) => r.is_empty()
    Negative(_) => false
  }
}

///|
/// `Negative(∅)` is a tautology ("not selected OR any version").
pub fn Term::is_universal(self : Term) -> Bool {
  match self {
    Negative(r) => r.is_empty()
    Positive(_) => false
  }
}

///|
pub fn Term::contains(self : Term, v : SemVer) -> Bool {
  match self {
    Positive(r) => r.contains(v)
    Negative(r) => !r.contains(v)
  }
}

///|
pub fn Term::intersection(self : Term, other : Term) -> Term {
  match (self, other) {
    (Positive(a), Positive(b)) => Positive(a.intersection(b))
    (Negative(a), Negative(b)) => Negative(a.union(b))
    (Positive(a), Negative(b)) => Positive(a.difference(b))
    (Negative(a), Positive(b)) => Positive(b.difference(a))
  }
}

///|
pub fn Term::union(self : Term, other : Term) -> Term {
  self.negate().intersection(other.negate()).negate()
}

///|
/// Compute the relation of `self` (current assignment) to `other` (incompatibility term):
/// - `Satisfied`: every solution matching `self` also matches `other` (self ⊆ other)
/// - `Contradicted`: no solution can match both `self` and `other` (self ∩ other = ∅)
/// - `Inconclusive`: otherwise
pub fn Term::relation(self : Term, other : Term) -> SetRelation {
  if self.intersection(other.negate()).is_empty() {
    Satisfied
  } else if self.intersection(other).is_empty() {
    Contradicted
  } else {
    Inconclusive
  }
}

///|
pub fn Term::format_with_pkg(self : Term, pkg : String) -> String {
  match self {
    Positive(r) =>
      if r.is_full() {
        pkg
      } else {
        pkg + " " + format_semver_ranges(r)
      }
    Negative(r) =>
      if r.is_full() {
        "not " + pkg
      } else {
        "not " + pkg + " " + format_semver_ranges(r)
      }
  }
}
