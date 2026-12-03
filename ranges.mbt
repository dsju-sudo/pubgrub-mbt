///|
/// Generic Canonical Interval-Set Algebra `Ranges[V]` for PubGrub.
/// Represents any finite union of disjoint, sorted, maximally coalesced
/// intervals over any totally ordered type `V : Compare + Eq`.
/// Forms a complete Boolean algebra (union, intersection, complement, difference,
/// subset, disjointness) with zero external dependencies.

///|
#derive(Eq, Debug)
pub(all) enum Bound[V] {
  Unbounded
  Included(V)
  Excluded(V)
}

///|
#derive(Eq, Debug)
pub(all) struct Interval[V] {
  lo : Bound[V]
  hi : Bound[V]
}

///|
#derive(Eq, Debug)
pub(all) struct Ranges[V] {
  segments : Array[Interval[V]]
}

///|
/// Compare two lower bounds: Unbounded is -infinity; Included(v) < Excluded(v).
fn[V : Compare] cmp_lo(a : Bound[V], b : Bound[V]) -> Int32 {
  match (a, b) {
    (Unbounded, Unbounded) => 0
    (Unbounded, _) => -1
    (_, Unbounded) => 1
    (Included(x), Included(y)) => x.compare(y)
    (Excluded(x), Excluded(y)) => x.compare(y)
    (Included(x), Excluded(y)) => {
      let c = x.compare(y)
      if c != 0 {
        c
      } else {
        -1
      }
    }
    (Excluded(x), Included(y)) => {
      let c = x.compare(y)
      if c != 0 {
        c
      } else {
        1
      }
    }
  }
}

///|
/// Compare two upper bounds: Unbounded is +infinity; Excluded(v) < Included(v).
fn[V : Compare] cmp_hi(a : Bound[V], b : Bound[V]) -> Int32 {
  match (a, b) {
    (Unbounded, Unbounded) => 0
    (Unbounded, _) => 1
    (_, Unbounded) => -1
    (Included(x), Included(y)) => x.compare(y)
    (Excluded(x), Excluded(y)) => x.compare(y)
    (Excluded(x), Included(y)) => {
      let c = x.compare(y)
      if c != 0 {
        c
      } else {
        -1
      }
    }
    (Included(x), Excluded(y)) => {
      let c = x.compare(y)
      if c != 0 {
        c
      } else {
        1
      }
    }
  }
}

///|
fn[V : Compare] interval_is_empty(iv : Interval[V]) -> Bool {
  match (iv.lo, iv.hi) {
    (Unbounded, _) | (_, Unbounded) => false
    (Included(a), Included(b)) => a.compare(b) > 0
    (Included(a), Excluded(b)) => a.compare(b) >= 0
    (Excluded(a), Included(b)) => a.compare(b) >= 0
    (Excluded(a), Excluded(b)) => a.compare(b) >= 0
  }
}

///|
/// Check if two sorted intervals overlap or are immediately adjacent
/// (e.g., [1, 2) and [2, 3] touch and coalesce into [1, 3]).
fn[V : Compare] intervals_touch_or_overlap(
  left : Interval[V],
  right : Interval[V],
) -> Bool {
  match (left.hi, right.lo) {
    (Unbounded, _) | (_, Unbounded) => true
    (Included(a), Included(b)) => a.compare(b) >= 0
    (Included(a), Excluded(b)) => a.compare(b) >= 0
    (Excluded(a), Included(b)) => a.compare(b) >= 0
    (Excluded(a), Excluded(b)) => a.compare(b) > 0
  }
}

///|
fn[V : Compare] max_hi(a : Bound[V], b : Bound[V]) -> Bound[V] {
  if cmp_hi(a, b) >= 0 {
    a
  } else {
    b
  }
}

///|
fn[V : Compare] max_lo(a : Bound[V], b : Bound[V]) -> Bound[V] {
  if cmp_lo(a, b) >= 0 {
    a
  } else {
    b
  }
}

///|
fn[V : Compare] min_hi(a : Bound[V], b : Bound[V]) -> Bound[V] {
  if cmp_hi(a, b) <= 0 {
    a
  } else {
    b
  }
}

///|
/// Canonicalize a list of raw intervals into sorted, disjoint, coalesced form.
fn[V : Compare] canonicalize(raw : Array[Interval[V]]) -> Ranges[V] {
  let valid : Array[Interval[V]] = []
  for i = 0; i < raw.length(); i = i + 1 {
    if !interval_is_empty(raw[i]) {
      valid.push(raw[i])
    }
  }
  if valid.length() == 0 {
    return { segments: [], }
  }
  valid.sort_by(fn(a, b) { cmp_lo(a.lo, b.lo) })
  let merged : Array[Interval[V]] = [valid[0]]
  for i = 1; i < valid.length(); i = i + 1 {
    let last = merged[merged.length() - 1]
    let cur = valid[i]
    if intervals_touch_or_overlap(last, cur) {
      merged[merged.length() - 1] = {
        lo: last.lo,
        hi: max_hi(last.hi, cur.hi),
      }
    } else {
      merged.push(cur)
    }
  }
  { segments: merged, }
}

///|
pub fn[V] Ranges::empty() -> Ranges[V] {
  { segments: [], }
}

///|
pub fn[V] Ranges::full() -> Ranges[V] {
  { segments: [{ lo: Unbounded, hi: Unbounded, }], }
}

///|
pub fn[V] Ranges::singleton(v : V) -> Ranges[V] {
  { segments: [{ lo: Included(v), hi: Included(v), }], }
}

///|
pub fn[V : Compare] Ranges::from_bounds(
  lo : Bound[V],
  hi : Bound[V],
) -> Ranges[V] {
  canonicalize([{ lo, hi, }])
}

///|
/// Half-open interval [lo, hi) — the bread and butter of SemVer caret/tilde ranges.
pub fn[V : Compare] Ranges::between(lo : V, hi : V) -> Ranges[V] {
  Ranges::from_bounds(Included(lo), Excluded(hi))
}

///|
pub fn[V] Ranges::higher_than(v : V) -> Ranges[V] {
  { segments: [{ lo: Included(v), hi: Unbounded, }], }
}

///|
pub fn[V] Ranges::strictly_higher_than(v : V) -> Ranges[V] {
  { segments: [{ lo: Excluded(v), hi: Unbounded, }], }
}

///|
pub fn[V] Ranges::lower_than(v : V) -> Ranges[V] {
  { segments: [{ lo: Unbounded, hi: Included(v), }], }
}

///|
pub fn[V] Ranges::strictly_lower_than(v : V) -> Ranges[V] {
  { segments: [{ lo: Unbounded, hi: Excluded(v), }], }
}

///|
pub fn[V] Ranges::is_empty(self : Ranges[V]) -> Bool {
  self.segments.length() == 0
}

///|
pub fn[V : Eq] Ranges::is_full(self : Ranges[V]) -> Bool {
  self.segments.length() == 1 &&
  self.segments[0].lo == Unbounded &&
  self.segments[0].hi == Unbounded
}

///|
pub fn[V : Compare] Ranges::contains(self : Ranges[V], v : V) -> Bool {
  for i = 0; i < self.segments.length(); i = i + 1 {
    let iv = self.segments[i]
    let ok_lo = match iv.lo {
      Unbounded => true
      Included(a) => v.compare(a) >= 0
      Excluded(a) => v.compare(a) > 0
    }
    let ok_hi = match iv.hi {
      Unbounded => true
      Included(b) => v.compare(b) <= 0
      Excluded(b) => v.compare(b) < 0
    }
    if ok_lo && ok_hi {
      return true
    }
  }
  false
}

///|
pub fn[V : Compare] Ranges::union(
  self : Ranges[V],
  other : Ranges[V],
) -> Ranges[V] {
  let all : Array[Interval[V]] = []
  for i = 0; i < self.segments.length(); i = i + 1 {
    all.push(self.segments[i])
  }
  for i = 0; i < other.segments.length(); i = i + 1 {
    all.push(other.segments[i])
  }
  canonicalize(all)
}

///|
pub fn[V : Compare] Ranges::intersection(
  self : Ranges[V],
  other : Ranges[V],
) -> Ranges[V] {
  let raw : Array[Interval[V]] = []
  let mut i = 0
  let mut j = 0
  while i < self.segments.length() && j < other.segments.length() {
    let a = self.segments[i]
    let b = other.segments[j]
    let iv : Interval[V] = { lo: max_lo(a.lo, b.lo), hi: min_hi(a.hi, b.hi), }
    if !interval_is_empty(iv) {
      raw.push(iv)
    }
    if cmp_hi(a.hi, b.hi) <= 0 {
      i = i + 1
    } else {
      j = j + 1
    }
  }
  { segments: raw, }
}

///|
pub fn[V] Ranges::complement(self : Ranges[V]) -> Ranges[V] {
  if self.segments.length() == 0 {
    return Ranges::full()
  }
  let out : Array[Interval[V]] = []
  let mut cur_lo : Bound[V] = Unbounded
  for i = 0; i < self.segments.length(); i = i + 1 {
    let iv = self.segments[i]
    match iv.lo {
      Unbounded => ()
      Included(v) => out.push({ lo: cur_lo, hi: Excluded(v), })
      Excluded(v) => out.push({ lo: cur_lo, hi: Included(v), })
    }
    match iv.hi {
      Unbounded => return { segments: out, }
      Included(v) => cur_lo = Excluded(v)
      Excluded(v) => cur_lo = Included(v)
    }
  }
  out.push({ lo: cur_lo, hi: Unbounded, })
  { segments: out, }
}

///|
pub fn[V : Compare] Ranges::difference(
  self : Ranges[V],
  other : Ranges[V],
) -> Ranges[V] {
  self.intersection(other.complement())
}

///|
pub fn[V : Compare] Ranges::is_disjoint(
  self : Ranges[V],
  other : Ranges[V],
) -> Bool {
  self.intersection(other).is_empty()
}

///|
pub fn[V : Compare] Ranges::subset_of(
  self : Ranges[V],
  other : Ranges[V],
) -> Bool {
  self.difference(other).is_empty()
}

///|
/// Pretty-print a `Ranges[SemVer]` in clean human-readable notation.
pub fn format_semver_ranges(r : Ranges[SemVer]) -> String {
  if r.is_empty() {
    return "∅"
  }
  if r.is_full() {
    return "*"
  }
  let buf = StringBuilder()
  for i = 0; i < r.segments.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(" || ")
    }
    let iv = r.segments[i]
    match (iv.lo, iv.hi) {
      (Included(a), Included(b)) if a == b =>
        buf.write_string(Show::to_string(a))
      (Unbounded, Included(b)) => buf.write_string("<=" + Show::to_string(b))
      (Unbounded, Excluded(b)) => buf.write_string("<" + Show::to_string(b))
      (Included(a), Unbounded) => buf.write_string(">=" + Show::to_string(a))
      (Excluded(a), Unbounded) => buf.write_string(">" + Show::to_string(a))
      (lo, hi) => {
        match lo {
          Included(a) => buf.write_string(">=" + Show::to_string(a))
          Excluded(a) => buf.write_string(">" + Show::to_string(a))
          Unbounded => ()
        }
        buf.write_string(", ")
        match hi {
          Included(b) => buf.write_string("<=" + Show::to_string(b))
          Excluded(b) => buf.write_string("<" + Show::to_string(b))
          Unbounded => ()
        }
      }
    }
  }
  buf.to_string()
}

///|
fn parse_partial_version(
  raw : String,
) -> (Int32, Int32?, Int32?, Array[PreIdent]) raise SemVerError {
  let mut s = raw.trim().to_owned()
  if s.has_prefix("v") || s.has_prefix("V") {
    s = String::from_array(s.to_array()[1:])
  }
  // If full SemVer with pre-release, delegate to SemVer::parse
  if s.contains("-") || s.contains("+") {
    let sv = SemVer::parse(s)
    return (sv.major, Some(sv.minor), Some(sv.patch), sv.pre)
  }
  let parts = split_char(s, '.')
  if parts.length() == 1 {
    return (parse_nonneg_int(parts[0]), None, None, [])
  }
  if parts.length() == 2 {
    if parts[1] == "*" || parts[1] == "x" || parts[1] == "X" {
      return (parse_nonneg_int(parts[0]), None, None, [])
    }
    return (
      parse_nonneg_int(parts[0]),
      Some(parse_nonneg_int(parts[1])),
      None,
      [],
    )
  }
  if parts.length() == 3 {
    if parts[2] == "*" || parts[2] == "x" || parts[2] == "X" {
      return (
        parse_nonneg_int(parts[0]),
        Some(parse_nonneg_int(parts[1])),
        None,
        [],
      )
    }
    return (
      parse_nonneg_int(parts[0]),
      Some(parse_nonneg_int(parts[1])),
      Some(parse_nonneg_int(parts[2])),
      [],
    )
  }
  raise SemVerError("invalid version requirement token: " + raw)
}

///|
fn parse_single_comparator(raw : String) -> Ranges[SemVer] raise SemVerError {
  let s = raw.trim().to_owned()
  if s == "" || s == "*" || s == "x" || s == "X" {
    return Ranges::full()
  }
  if s.has_prefix(">=") {
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[2:]),
    )
    let lo = SemVer::new(maj, min_opt.unwrap_or(0), pat_opt.unwrap_or(0), pre~)
    return Ranges::higher_than(lo)
  }
  if s.has_prefix("<=") {
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[2:]),
    )
    match (min_opt, pat_opt) {
      (Some(mn), Some(pt)) =>
        return Ranges::lower_than(SemVer::new(maj, mn, pt, pre~))
      (Some(mn), None) =>
        return Ranges::strictly_lower_than(SemVer::new(maj, mn + 1, 0))
      (None, _) =>
        return Ranges::strictly_lower_than(SemVer::new(maj + 1, 0, 0))
    }
  }
  if s.has_prefix("!=") {
    let sv = SemVer::parse(String::from_array(s.to_array()[2:]))
    return Ranges::singleton(sv).complement()
  }
  if s.has_prefix(">") {
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[1:]),
    )
    let lo = SemVer::new(maj, min_opt.unwrap_or(0), pat_opt.unwrap_or(0), pre~)
    return Ranges::strictly_higher_than(lo)
  }
  if s.has_prefix("<") {
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[1:]),
    )
    let hi = SemVer::new(maj, min_opt.unwrap_or(0), pat_opt.unwrap_or(0), pre~)
    return Ranges::strictly_lower_than(hi)
  }
  if s.has_prefix("==") {
    let sv = SemVer::parse(String::from_array(s.to_array()[2:]))
    return Ranges::singleton(sv)
  }
  if s.has_prefix("=") {
    let sv = SemVer::parse(String::from_array(s.to_array()[1:]))
    return Ranges::singleton(sv)
  }
  if s.has_prefix("^") {
    // Cargo/npm caret semantics: ^1.2.3 => >=1.2.3, <2.0.0; ^0.2.3 => >=0.2.3, <0.3.0; ^0.0.3 => >=0.0.3, <0.0.4
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[1:]),
    )
    let mn = min_opt.unwrap_or(0)
    let pt = pat_opt.unwrap_or(0)
    let lo = SemVer::new(maj, mn, pt, pre~)
    let hi = if maj > 0 {
      SemVer::new(maj + 1, 0, 0)
    } else if mn > 0 || min_opt is None {
      if min_opt is None {
        SemVer::new(1, 0, 0)
      } else {
        SemVer::new(0, mn + 1, 0)
      }
    } else if pat_opt is None {
      SemVer::new(0, 1, 0)
    } else {
      SemVer::new(0, 0, pt + 1)
    }
    return Ranges::between(lo, hi)
  }
  if s.has_prefix("~") {
    // Tilde semantics: ~1.2.3 => >=1.2.3, <1.3.0; ~1 => >=1.0.0, <2.0.0
    let (maj, min_opt, pat_opt, pre) = parse_partial_version(
      String::from_array(s.to_array()[1:]),
    )
    let lo = SemVer::new(maj, min_opt.unwrap_or(0), pat_opt.unwrap_or(0), pre~)
    let hi = match min_opt {
      Some(mn) => SemVer::new(maj, mn + 1, 0)
      None => SemVer::new(maj + 1, 0, 0)
    }
    return Ranges::between(lo, hi)
  }
  // Wildcard or exact version
  let (maj, min_opt, pat_opt, pre) = parse_partial_version(s)
  match (min_opt, pat_opt) {
    (Some(mn), Some(pt)) => Ranges::singleton(SemVer::new(maj, mn, pt, pre~))
    (Some(mn), None) =>
      Ranges::between(SemVer::new(maj, mn, 0), SemVer::new(maj, mn + 1, 0))
    (None, _) =>
      Ranges::between(SemVer::new(maj, 0, 0), SemVer::new(maj + 1, 0, 0))
  }
}

///|
/// Parse full SemVer range requirements with `||` (union) and `,` (intersection).
/// Examples:
///   `"^1.2.0"`
///   `">=1.0.0, <2.0.0"`
///   `"^1.0.0 || ^2.0.0"`
///   `"~0.4.2, !=0.4.5"`
pub fn parse_semver_range(req : String) -> Ranges[SemVer] raise SemVerError {
  let trimmed = req.trim().to_owned()
  if trimmed == "" || trimmed == "*" {
    return Ranges::full()
  }
  // Split by "||"
  let chars = trimmed.to_array()
  let or_parts : Array[String] = []
  let mut start = 0
  let mut i = 0
  while i < chars.length() {
    if chars[i] == '|' && i + 1 < chars.length() && chars[i + 1] == '|' {
      or_parts.push(String::from_array(chars[start:i]))
      i = i + 2
      start = i
    } else {
      i = i + 1
    }
  }
  or_parts.push(String::from_array(chars[start:]))

  let mut union_acc : Ranges[SemVer] = Ranges::empty()
  for p = 0; p < or_parts.length(); p = p + 1 {
    let and_parts = split_char(or_parts[p], ',')
    let mut inter_acc : Ranges[SemVer] = Ranges::full()
    for q = 0; q < and_parts.length(); q = q + 1 {
      let comp = parse_single_comparator(and_parts[q])
      inter_acc = inter_acc.intersection(comp)
    }
    union_acc = union_acc.union(inter_acc)
  }
  union_acc
}
