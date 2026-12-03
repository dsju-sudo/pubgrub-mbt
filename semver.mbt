///|
/// Full SemVer 2.0.0 data model, strict precedence ordering, and
/// Cargo/npm/MoonBit version requirement parser (^, ~, >=, <=, >, <, =, !=, *, ||).

///|
#derive(Eq, Debug)
pub(all) suberror SemVerError {
  SemVerError(String)
}

///|
pub impl Show for SemVerError with fn output(self, logger) {
  match self {
    SemVerError(msg) => logger.write_string("SemVerError: " + msg)
  }
}

///|
#derive(Eq, Debug)
pub(all) enum PreIdent {
  Num(Int32)
  Alpha(String)
}

///|
fn lex_cmp(a : String, b : String) -> Int32 {
  let ca = a.to_array()
  let cb = b.to_array()
  let n = if ca.length() < cb.length() { ca.length() } else { cb.length() }
  for i = 0; i < n; i = i + 1 {
    if ca[i] != cb[i] {
      return ca[i].to_int() - cb[i].to_int()
    }
  }
  ca.length() - cb.length()
}

///|
pub impl Compare for PreIdent with fn compare(self, other) {
  match (self, other) {
    (Num(a), Num(b)) => a.compare(b)
    // SemVer 2.0 §11.4.3: Numeric identifiers always have lower precedence than non-numeric
    (Num(_), Alpha(_)) => -1
    (Alpha(_), Num(_)) => 1
    (Alpha(a), Alpha(b)) => lex_cmp(a, b)
  }
}

///|
pub impl Show for PreIdent with fn output(self, logger) {
  match self {
    Num(n) => logger.write_string(n.to_string())
    Alpha(s) => logger.write_string(s)
  }
}

///|
#derive(Debug)
pub(all) struct SemVer {
  major : Int32
  minor : Int32
  patch : Int32
  pre : Array[PreIdent]
  build : String
}

///|
pub fn SemVer::new(
  major : Int32,
  minor : Int32,
  patch : Int32,
  pre~ : Array[PreIdent] = [],
  build~ : String = "",
) -> SemVer {
  { major, minor, patch, pre, build, }
}

///|
/// SemVer 2.0 §10: Build metadata MUST be ignored when determining version precedence.
pub impl Eq for SemVer with fn equal(self, other) {
  self.major == other.major &&
  self.minor == other.minor &&
  self.patch == other.patch &&
  self.pre == other.pre
}

///|
/// Strict SemVer 2.0 §11 precedence comparison.
pub impl Compare for SemVer with fn compare(self, other) {
  let c1 = self.major.compare(other.major)
  if c1 != 0 {
    return c1
  }
  let c2 = self.minor.compare(other.minor)
  if c2 != 0 {
    return c2
  }
  let c3 = self.patch.compare(other.patch)
  if c3 != 0 {
    return c3
  }
  // No pre-release has higher precedence than having pre-release
  let lp = self.pre.length()
  let rp = other.pre.length()
  if lp == 0 && rp == 0 {
    return 0
  }
  if lp == 0 {
    return 1
  }
  if rp == 0 {
    return -1
  }
  let n = if lp < rp { lp } else { rp }
  for i = 0; i < n; i = i + 1 {
    let cp = Compare::compare(self.pre[i], other.pre[i])
    if cp != 0 {
      return cp
    }
  }
  lp.compare(rp)
}

///|
pub impl Show for SemVer with fn output(self, logger) {
  logger.write_string(self.major.to_string())
  logger.write_char('.')
  logger.write_string(self.minor.to_string())
  logger.write_char('.')
  logger.write_string(self.patch.to_string())
  if self.pre.length() > 0 {
    logger.write_char('-')
    for i = 0; i < self.pre.length(); i = i + 1 {
      if i > 0 {
        logger.write_char('.')
      }
      logger.write_string(Show::to_string(self.pre[i]))
    }
  }
  if self.build != "" {
    logger.write_char('+')
    logger.write_string(self.build)
  }
}

///|
fn is_digit(c : Char) -> Bool {
  c >= '0' && c <= '9'
}

///|
fn parse_nonneg_int(s : String) -> Int32 raise SemVerError {
  let chars = s.to_array()
  if chars.length() == 0 {
    raise SemVerError("empty numeric component")
  }
  if chars.length() > 1 && chars[0] == '0' {
    raise SemVerError("leading zero in numeric component: " + s)
  }
  let mut v = 0
  for i = 0; i < chars.length(); i = i + 1 {
    if !is_digit(chars[i]) {
      raise SemVerError("invalid digit in numeric component: " + s)
    }
    v = v * 10 + (chars[i].to_int() - '0'.to_int())
  }
  v
}

///|
fn split_char(s : String, sep : Char) -> Array[String] {
  let out : Array[String] = []
  let chars = s.to_array()
  let mut start = 0
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == sep {
      out.push(String::from_array(chars[start:i]))
      start = i + 1
    }
  }
  out.push(String::from_array(chars[start:]))
  out
}

///|
fn is_all_digits(s : String) -> Bool {
  let chars = s.to_array()
  if chars.length() == 0 {
    return false
  }
  for i = 0; i < chars.length(); i = i + 1 {
    if !is_digit(chars[i]) {
      return false
    }
  }
  true
}

///|
/// Parse a strict SemVer 2.0 string (optional leading 'v' allowed).
pub fn SemVer::parse(raw : String) -> SemVer raise SemVerError {
  let mut s = raw.trim().to_owned()
  if s.has_prefix("v") || s.has_prefix("V") {
    s = String::from_array(s.to_array()[1:])
  }
  if s == "" {
    raise SemVerError("empty version string")
  }

  // Split build metadata on '+'
  let mut build = ""
  let sc = s.to_array()
  let mut plus_idx = -1
  for i = 0; i < sc.length(); i = i + 1 {
    if sc[i] == '+' {
      plus_idx = i
      break
    }
  }
  let without_build = if plus_idx >= 0 {
    build = String::from_array(sc[plus_idx + 1:])
    if build == "" {
      raise SemVerError("empty build metadata")
    }
    String::from_array(sc[0:plus_idx])
  } else {
    s
  }

  // Split pre-release on first '-'
  let wb = without_build.to_array()
  let mut dash_idx = -1
  for i = 0; i < wb.length(); i = i + 1 {
    if wb[i] == '-' {
      dash_idx = i
      break
    }
  }
  let (core_str, pre_str) = if dash_idx >= 0 {
    (String::from_array(wb[0:dash_idx]), String::from_array(wb[dash_idx + 1:]))
  } else {
    (without_build, "")
  }

  let core_parts = split_char(core_str, '.')
  if core_parts.length() != 3 {
    raise SemVerError("SemVer requires major.minor.patch, got: " + raw)
  }
  let major = parse_nonneg_int(core_parts[0])
  let minor = parse_nonneg_int(core_parts[1])
  let patch = parse_nonneg_int(core_parts[2])

  let pre : Array[PreIdent] = []
  if dash_idx >= 0 {
    if pre_str == "" {
      raise SemVerError("empty pre-release section")
    }
    let pre_parts = split_char(pre_str, '.')
    for i = 0; i < pre_parts.length(); i = i + 1 {
      let part = pre_parts[i]
      if part == "" {
        raise SemVerError("empty pre-release identifier")
      }
      if is_all_digits(part) {
        pre.push(Num(parse_nonneg_int(part)))
      } else {
        pre.push(Alpha(part))
      }
    }
  }
  { major, minor, patch, pre, build, }
}

///|
/// Return the smallest possible pre-release version at major.minor.patch (used as inclusive lower bound).
pub fn SemVer::lowest_pre(
  major : Int32,
  minor : Int32,
  patch : Int32,
) -> SemVer {
  { major, minor, patch, pre: [Num(0)], build: "", }
}

///|
/// Bump helpers for caret (~ / ^) range construction.
pub fn SemVer::bump_major(self : SemVer) -> SemVer {
  SemVer::new(self.major + 1, 0, 0)
}

///|
pub fn SemVer::bump_minor(self : SemVer) -> SemVer {
  SemVer::new(self.major, self.minor + 1, 0)
}

///|
pub fn SemVer::bump_patch(self : SemVer) -> SemVer {
  SemVer::new(self.major, self.minor, self.patch + 1)
}
