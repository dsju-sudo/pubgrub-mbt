///|
/// Unit & algebraic-law tests for SemVer 2.0 and generic Ranges[V].

///|
test "SemVer 2.0 parsing and strict precedence" {
  let v1 = @pubgrub.SemVer::parse("1.0.0-alpha")
  let v2 = @pubgrub.SemVer::parse("1.0.0-alpha.1")
  let v3 = @pubgrub.SemVer::parse("1.0.0-alpha.beta")
  let v4 = @pubgrub.SemVer::parse("1.0.0-beta")
  let v5 = @pubgrub.SemVer::parse("1.0.0-rc.1")
  let v6 = @pubgrub.SemVer::parse("1.0.0")
  let v6_build = @pubgrub.SemVer::parse("1.0.0+20261203")

  assert_true(v1 < v2)
  assert_true(v2 < v3)
  assert_true(v3 < v4)
  assert_true(v4 < v5)
  assert_true(v5 < v6)
  // Build metadata must be ignored for equality & ordering
  assert_eq(v6, v6_build)
  assert_eq(Compare::compare(v6, v6_build), 0)
}

///|
test "Ranges Boolean algebra laws: De Morgan, involution, coalescing" {
  let a = @pubgrub.parse_semver_range(">=1.0.0, <2.0.0")
  let b = @pubgrub.parse_semver_range(">=1.5.0, <3.0.0")

  // Involution: ~~A == A
  assert_eq(a.complement().complement(), a)
  // De Morgan: ~(A U B) == ~A ∩ ~B
  assert_eq(
    a.union(b).complement(),
    a.complement().intersection(b.complement()),
  )
  // Coalescing adjacent half-open intervals [1, 2) U [2, 3) == [1, 3)
  let c1 = @pubgrub.parse_semver_range("^1.0.0")
  let c2 = @pubgrub.parse_semver_range("^2.0.0")
  let merged = c1.union(c2)
  assert_eq(merged, @pubgrub.parse_semver_range(">=1.0.0, <3.0.0"))
  assert_true(merged.contains(@pubgrub.SemVer::parse("2.5.0")))
  assert_false(merged.contains(@pubgrub.SemVer::parse("3.0.0")))
}

///|
test "Cargo caret, tilde, wildcard, and exclusion ranges" {
  let caret0 = @pubgrub.parse_semver_range("^0.2.3")
  assert_true(caret0.contains(@pubgrub.SemVer::parse("0.2.9")))
  assert_false(caret0.contains(@pubgrub.SemVer::parse("0.3.0")))

  let caret00 = @pubgrub.parse_semver_range("^0.0.3")
  assert_true(caret00.contains(@pubgrub.SemVer::parse("0.0.3")))
  assert_false(caret00.contains(@pubgrub.SemVer::parse("0.0.4")))

  let tilde = @pubgrub.parse_semver_range("~1.2.3, !=1.2.5")
  assert_true(tilde.contains(@pubgrub.SemVer::parse("1.2.4")))
  assert_false(tilde.contains(@pubgrub.SemVer::parse("1.2.5")))
  assert_true(tilde.contains(@pubgrub.SemVer::parse("1.2.6")))
  assert_false(tilde.contains(@pubgrub.SemVer::parse("1.3.0")))
}
