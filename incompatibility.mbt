///|
/// PubGrub Incompatibilities (CDCL learned & external clauses) and Resolution.

///|
#derive(Eq, Debug)
pub(all) enum IncompatKind {
  NotRoot(String, SemVer)
  NoVersions(String, Ranges[SemVer])
  FromDependencyOf(String, Ranges[SemVer], String, Ranges[SemVer])
  Derived(Int32, Int32)
}

///|
#derive(Eq, Debug)
pub(all) struct IncompatTerm {
  pkg : String
  term : Term
}

///|
#derive(Eq, Debug)
pub(all) struct Incompatibility {
  id : Int32
  terms : Array[IncompatTerm]
  kind : IncompatKind
}

///|
pub fn Incompatibility::get_term(self : Incompatibility, pkg : String) -> Term? {
  for i = 0; i < self.terms.length(); i = i + 1 {
    if self.terms[i].pkg == pkg {
      return Some(self.terms[i].term)
    }
  }
  None
}

///|
pub fn Incompatibility::is_failure(
  self : Incompatibility,
  root : String,
) -> Bool {
  if self.terms.length() == 0 {
    return true
  }
  self.terms.length() == 1 && self.terms[0].pkg == root
}

///|
pub struct IncompatStore {
  items : Array[Incompatibility]
}

///|
pub fn IncompatStore::new() -> IncompatStore {
  { items: [], }
}

///|
pub fn IncompatStore::get(self : IncompatStore, id : Int32) -> Incompatibility {
  self.items[id]
}

///|
pub fn IncompatStore::len(self : IncompatStore) -> Int32 {
  self.items.length()
}

///|
fn canonical_terms(raw : Array[IncompatTerm]) -> Array[IncompatTerm] {
  let out : Array[IncompatTerm] = []
  for i = 0; i < raw.length(); i = i + 1 {
    let it = raw[i]
    if it.term.is_universal() {
      continue
    }
    let mut merged = false
    for j = 0; j < out.length(); j = j + 1 {
      if out[j].pkg == it.pkg {
        out[j] = { pkg: it.pkg, term: out[j].term.intersection(it.term), }
        merged = true
        break
      }
    }
    if !merged {
      out.push(it)
    }
  }
  out.sort_by(fn(a, b) { lex_cmp(a.pkg, b.pkg) })
  out
}

///|
pub fn IncompatStore::add(
  self : IncompatStore,
  raw_terms : Array[IncompatTerm],
  kind : IncompatKind,
) -> Int32 {
  let terms = canonical_terms(raw_terms)
  // Deduplicate identical external clauses
  for i = 0; i < self.items.length(); i = i + 1 {
    if self.items[i].terms == terms {
      return self.items[i].id
    }
  }
  let id = self.items.length()
  self.items.push({ id, terms, kind, })
  id
}

///|
pub fn IncompatStore::add_not_root(
  self : IncompatStore,
  root : String,
  ver : SemVer,
) -> Int32 {
  self.add(
    [{ pkg: root, term: Negative(Ranges::singleton(ver)), }],
    NotRoot(root, ver),
  )
}

///|
pub fn IncompatStore::add_no_versions(
  self : IncompatStore,
  pkg : String,
  range : Ranges[SemVer],
) -> Int32 {
  self.add([{ pkg, term: Positive(range), }], NoVersions(pkg, range))
}

///|
pub fn IncompatStore::add_dependency(
  self : IncompatStore,
  pkg : String,
  pkg_range : Ranges[SemVer],
  dep : String,
  dep_range : Ranges[SemVer],
) -> Int32 {
  if pkg == dep {
    // Self-dependency: pkg ∈ pkg_range requires pkg ∈ dep_range => incompatible with pkg_range \ dep_range
    let bad = pkg_range.difference(dep_range)
    return self.add(
      [{ pkg, term: Positive(bad), }],
      FromDependencyOf(pkg, pkg_range, dep, dep_range),
    )
  }
  self.add(
    [
      { pkg, term: Positive(pkg_range), },
      { pkg: dep, term: Negative(dep_range), },
    ],
    FromDependencyOf(pkg, pkg_range, dep, dep_range),
  )
}

///|
/// Resolve two incompatibilities along pivot package `pivot_pkg` (CDCL resolution rule):
/// - For `pivot_pkg`: take the UNION of its terms (dropping if universal).
/// - For every other package `q`: take the INTERSECTION of its terms.
pub fn IncompatStore::resolve_pair(
  self : IncompatStore,
  id1 : Int32,
  id2 : Int32,
  pivot_pkg : String,
) -> Int32 {
  let inc1 = self.items[id1]
  let inc2 = self.items[id2]
  let combined : Array[IncompatTerm] = []

  for i = 0; i < inc1.terms.length(); i = i + 1 {
    let t = inc1.terms[i]
    if t.pkg != pivot_pkg {
      combined.push(t)
    }
  }
  for i = 0; i < inc2.terms.length(); i = i + 1 {
    let t = inc2.terms[i]
    if t.pkg != pivot_pkg {
      combined.push(t)
    }
  }
  match (inc1.get_term(pivot_pkg), inc2.get_term(pivot_pkg)) {
    (Some(t1), Some(t2)) => {
      let u = t1.union(t2)
      if !u.is_universal() {
        combined.push({ pkg: pivot_pkg, term: u, })
      }
    }
    (Some(t1), None) => combined.push({ pkg: pivot_pkg, term: t1, })
    (None, Some(t2)) => combined.push({ pkg: pivot_pkg, term: t2, })
    (None, None) => ()
  }
  let terms = canonical_terms(combined)
  let id = self.items.length()
  self.items.push({ id, terms, kind: Derived(id1, id2), })
  id
}
