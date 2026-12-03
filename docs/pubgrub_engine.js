function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB12MutArrayViewGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub4Term8Positive.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo7pubgrub4Term8Negative(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub4Term8Negative.prototype.$tag = 1;
function _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(param0) {
  this.segments = param0;
}
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded() {}
_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded.prototype.$tag = 0;
var _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__ = new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded();
function _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded.prototype.$tag = 2;
function _M0TP211dsju_2dsudo7pubgrub14MemoryRegistry(param0) {
  this.packages = param0;
}
function _M0TPB5ArrayGUsRPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError.prototype.$tag = 0;
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211dsju_2dsudo7pubgrub8PreIdent3Num(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub8PreIdent3Num.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo7pubgrub8PreIdent5Alpha(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub8PreIdent5Alpha.prototype.$tag = 1;
function _M0TP211dsju_2dsudo7pubgrub6SemVer(param0, param1, param2, param3, param4) {
  this.major = param0;
  this.minor = param1;
  this.patch = param2;
  this.pre = param3;
  this.build = param4;
}
function _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo7pubgrub15PkgVersionEntry(param0, param1) {
  this.version = param0;
  this.deps = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub13DepConstraintE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo7pubgrub13DepConstraint(param0, param1) {
  this.dep_pkg = param0;
  this.range = param1;
}
function _M0DTPC16result6ResultGuRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(param0, param1) {
  this.pkg = param0;
  this.term = param1;
}
function _M0TP211dsju_2dsudo7pubgrub15Incompatibility(param0, param1, param2) {
  this.id = param0;
  this.terms = param1;
  this.kind = param2;
}
function _M0DTP211dsju_2dsudo7pubgrub12IncompatKind7NotRoot(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo7pubgrub12IncompatKind7NotRoot.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo7pubgrub12IncompatKind10NoVersions(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo7pubgrub12IncompatKind10NoVersions.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo7pubgrub12IncompatKind16FromDependencyOf(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211dsju_2dsudo7pubgrub12IncompatKind16FromDependencyOf.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo7pubgrub12IncompatKind7Derived(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo7pubgrub12IncompatKind7Derived.prototype.$tag = 3;
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub10AssignmentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo7pubgrub13IncompatStore(param0) {
  this.items = param0;
}
function _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15IncompatibilityE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211dsju_2dsudo7pubgrub10Assignment8Decision(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP211dsju_2dsudo7pubgrub10Assignment8Decision.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo7pubgrub10Assignment10Derivation(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211dsju_2dsudo7pubgrub10Assignment10Derivation.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP211dsju_2dsudo7pubgrub6SemVerEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo7pubgrub15PartialSolution(param0, param1) {
  this.assignments = param0;
  this.decision_level = param1;
}
function _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied() {}
_M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied.prototype.$tag = 0;
var _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied__ = new _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied();
function _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelContradicted() {}
_M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelContradicted.prototype.$tag = 1;
var _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelContradicted__ = new _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelContradicted();
function _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation18RelAlmostSatisfied(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo7pubgrub16IncompatRelation18RelAlmostSatisfied.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive() {}
_M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive.prototype.$tag = 3;
var _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive__ = new _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive();
function _M0TPB5ArrayGUsRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211dsju_2dsudo7pubgrub11SolveResult6Solved(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo7pubgrub11SolveResult6Solved.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo7pubgrub11SolveResult10NoSolution(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo7pubgrub11SolveResult10NoSolution.prototype.$tag = 1;
function _M0TP211dsju_2dsudo7pubgrub14ConflictReport(param0, param1, param2) {
  this.root_incompat_id = param0;
  this.store = param1;
  this.stats = param2;
}
function _M0TP211dsju_2dsudo7pubgrub10SolveStats(param0, param1, param2, param3) {
  this.decisions = param0;
  this.conflicts = param1;
  this.backjumps = param2;
  this.learned_clauses = param3;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPC16string6String4trimN6recordS890 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MP211dsju_2dsudo7pubgrub6SemVer5parseN6recordS1691 = new _M0TPC16string10StringView("v", 0, 1);
var _M0MP211dsju_2dsudo7pubgrub6SemVer5parseN6recordS1692 = new _M0TPC16string10StringView("V", 0, 1);
var _M0MPC16string10StringView4findN6constrS577 = 0;
var _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1734 = new _M0TPC16string10StringView("v", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1735 = new _M0TPC16string10StringView("V", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1736 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1737 = new _M0TPC16string10StringView("+", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1768 = new _M0TPC16string10StringView(">=", 0, 2);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1769 = new _M0TPC16string10StringView("<=", 0, 2);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1770 = new _M0TPC16string10StringView("!=", 0, 2);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1771 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1772 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1773 = new _M0TPC16string10StringView("==", 0, 2);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1774 = new _M0TPC16string10StringView("=", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1775 = new _M0TPC16string10StringView("^", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1776 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifestN6recordS2387 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifestN6recordS2388 = new _M0TPC16string10StringView("//", 0, 2);
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGUsRPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryEEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP211dsju_2dsudo7pubgrub10AssignmentE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGUsRPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryEEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP211dsju_2dsudo7pubgrub10AssignmentE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP211dsju_2dsudo7pubgrub10AssignmentE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP211dsju_2dsudo7pubgrub10AssignmentE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP211dsju_2dsudo7pubgrub10AssignmentE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub8PreIdentE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP211dsju_2dsudo7pubgrub8PreIdentPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub11SemVerErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP211dsju_2dsudo7pubgrub11SemVerErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP211dsju_2dsudo7pubgrub6SemVerPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String11from__array(chars) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(chars.end - chars.start | 0, 4) | 0);
  const _bind = chars.end - chars.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = chars.buf[chars.start + _ | 0];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS577;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP211dsju_2dsudo7pubgrub10AssignmentE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP211dsju_2dsudo7pubgrub10AssignmentE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP211dsju_2dsudo7pubgrub10AssignmentE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP211dsju_2dsudo7pubgrub10AssignmentE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP211dsju_2dsudo7pubgrub10AssignmentE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP211dsju_2dsudo7pubgrub10AssignmentE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP211dsju_2dsudo7pubgrub10AssignmentE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS890;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1012GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1013GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1012GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1012GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1012GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1013GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1013GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1013GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1013GRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(_M0MPC15array12MutArrayView5sliceGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(new _M0TPB12MutArrayViewGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGUsRPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryEEEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGsE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGsE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub8PreIdentE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (_M0IP211dsju_2dsudo7pubgrub8PreIdentPB2Eq5equal(self.buf[i], other.buf[i])) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (_M0IP211dsju_2dsudo7pubgrub8IntervalPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(self.buf[i], other.buf[i])) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub12IncompatTermE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (_M0IP211dsju_2dsudo7pubgrub12IncompatTermPB2Eq5equal(self.buf[i], other.buf[i])) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0MPC15array5Array5clearGsE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub8IntervalPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_x_1209, _x_1210) {
  return _M0IP211dsju_2dsudo7pubgrub5BoundPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_x_1209.lo, _x_1210.lo) && _M0IP211dsju_2dsudo7pubgrub5BoundPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_x_1209.hi, _x_1210.hi);
}
function _M0IP211dsju_2dsudo7pubgrub11SetRelationPB2Eq5equal(_x_1185, _x_1186) {
  switch (_x_1185) {
    case 0: {
      if (_x_1186 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1186 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1186 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub12IncompatTermPB2Eq5equal(_x_1089, _x_1090) {
  return _x_1089.pkg === _x_1090.pkg && _M0IP211dsju_2dsudo7pubgrub4TermPB2Eq5equal(_x_1089.term, _x_1090.term);
}
function _M0IP211dsju_2dsudo7pubgrub8PreIdentPB2Eq5equal(_x_1021, _x_1022) {
  if (_x_1021.$tag === 0) {
    const _Num = _x_1021;
    const _$42$x0_1023 = _Num._0;
    if (_x_1022.$tag === 0) {
      const _Num$2 = _x_1022;
      const _$42$y0_1024 = _Num$2._0;
      return _$42$x0_1023 === _$42$y0_1024;
    } else {
      return false;
    }
  } else {
    const _Alpha = _x_1021;
    const _$42$x0_1025 = _Alpha._0;
    if (_x_1022.$tag === 1) {
      const _Alpha$2 = _x_1022;
      const _$42$y0_1026 = _Alpha$2._0;
      return _$42$x0_1025 === _$42$y0_1026;
    } else {
      return false;
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub6RangesPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_x_1005, _x_1006) {
  return _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE(_x_1005.segments, _x_1006.segments);
}
function _M0IP211dsju_2dsudo7pubgrub16IncompatRelationPB2Eq5equal(_x_985, _x_986) {
  switch (_x_985.$tag) {
    case 0: {
      if (_x_986.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_986.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      const _RelAlmostSatisfied = _x_985;
      const _$42$x0_987 = _RelAlmostSatisfied._0;
      const _$42$x1_988 = _RelAlmostSatisfied._1;
      if (_x_986.$tag === 2) {
        const _RelAlmostSatisfied$2 = _x_986;
        const _$42$y0_989 = _RelAlmostSatisfied$2._0;
        const _$42$y1_990 = _RelAlmostSatisfied$2._1;
        return _$42$x0_987 === _$42$y0_989 && _M0IP211dsju_2dsudo7pubgrub4TermPB2Eq5equal(_$42$x1_988, _$42$y1_990);
      } else {
        return false;
      }
    }
    default: {
      if (_x_986.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub4TermPB2Eq5equal(_x_967, _x_968) {
  if (_x_967.$tag === 0) {
    const _Positive = _x_967;
    const _$42$x0_969 = _Positive._0;
    if (_x_968.$tag === 0) {
      const _Positive$2 = _x_968;
      const _$42$y0_970 = _Positive$2._0;
      return _M0IP211dsju_2dsudo7pubgrub6RangesPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_$42$x0_969, _$42$y0_970);
    } else {
      return false;
    }
  } else {
    const _Negative = _x_967;
    const _$42$x0_971 = _Negative._0;
    if (_x_968.$tag === 1) {
      const _Negative$2 = _x_968;
      const _$42$y0_972 = _Negative$2._0;
      return _M0IP211dsju_2dsudo7pubgrub6RangesPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_$42$x0_971, _$42$y0_972);
    } else {
      return false;
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub5BoundPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_x_949, _x_950) {
  switch (_x_949.$tag) {
    case 0: {
      if (_x_950.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      const _Included = _x_949;
      const _$42$x0_951 = _Included._0;
      if (_x_950.$tag === 1) {
        const _Included$2 = _x_950;
        const _$42$y0_952 = _Included$2._0;
        return _M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(_$42$x0_951, _$42$y0_952);
      } else {
        return false;
      }
    }
    default: {
      const _Excluded = _x_949;
      const _$42$x0_953 = _Excluded._0;
      if (_x_950.$tag === 2) {
        const _Excluded$2 = _x_950;
        const _$42$y0_954 = _Excluded$2._0;
        return _M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(_$42$x0_953, _$42$y0_954);
      } else {
        return false;
      }
    }
  }
}
function _M0MP211dsju_2dsudo7pubgrub4Term6negate(self) {
  if (self.$tag === 0) {
    const _Positive = self;
    const _r = _Positive._0;
    return new _M0DTP211dsju_2dsudo7pubgrub4Term8Negative(_r);
  } else {
    const _Negative = self;
    const _r = _Negative._0;
    return new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_r);
  }
}
function _M0MP211dsju_2dsudo7pubgrub4Term9is__empty(self) {
  if (self.$tag === 0) {
    const _Positive = self;
    const _r = _Positive._0;
    return _r.segments.len === 0;
  } else {
    return false;
  }
}
function _M0MP211dsju_2dsudo7pubgrub4Term13is__universal(self) {
  if (self.$tag === 1) {
    const _Negative = self;
    const _r = _Negative._0;
    return _r.segments.len === 0;
  } else {
    return false;
  }
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges8containsGRP211dsju_2dsudo7pubgrub6SemVerE(self, v) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.segments.len) {
      const _bind = self.segments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const iv = _bind.buf[i];
      const _bind$2 = iv.lo;
      let ok_lo;
      switch (_bind$2.$tag) {
        case 0: {
          ok_lo = true;
          break;
        }
        case 1: {
          const _Included = _bind$2;
          const _a = _Included._0;
          ok_lo = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(v, _a) >= 0;
          break;
        }
        default: {
          const _Excluded = _bind$2;
          const _a$2 = _Excluded._0;
          ok_lo = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(v, _a$2) > 0;
        }
      }
      const _bind$3 = iv.hi;
      let ok_hi;
      switch (_bind$3.$tag) {
        case 0: {
          ok_hi = true;
          break;
        }
        case 1: {
          const _Included$2 = _bind$3;
          const _b = _Included$2._0;
          ok_hi = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(v, _b) <= 0;
          break;
        }
        default: {
          const _Excluded$2 = _bind$3;
          const _b$2 = _Excluded$2._0;
          ok_hi = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(v, _b$2) < 0;
        }
      }
      if (ok_lo && ok_hi) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges4fullGRP211dsju_2dsudo7pubgrub6SemVerE() {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__, _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__)], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges10complementGRP211dsju_2dsudo7pubgrub6SemVerE(self) {
  if (self.segments.len === 0) {
    return _M0MP211dsju_2dsudo7pubgrub6Ranges4fullGRP211dsju_2dsudo7pubgrub6SemVerE();
  }
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0);
  let cur_lo = _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.segments.len) {
      const _bind = self.segments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const iv = _bind.buf[i];
      const _bind$2 = iv.lo;
      switch (_bind$2.$tag) {
        case 0: {
          break;
        }
        case 1: {
          const _Included = _bind$2;
          const _v = _Included._0;
          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(cur_lo, new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(_v)));
          break;
        }
        default: {
          const _Excluded = _bind$2;
          const _v$2 = _Excluded._0;
          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(cur_lo, new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(_v$2)));
        }
      }
      const _bind$3 = iv.hi;
      switch (_bind$3.$tag) {
        case 0: {
          return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(out);
        }
        case 1: {
          const _Included$2 = _bind$3;
          const _v$3 = _Included$2._0;
          cur_lo = new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(_v$3);
          break;
        }
        default: {
          const _Excluded$2 = _bind$3;
          const _v$4 = _Excluded$2._0;
          cur_lo = new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(_v$4);
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(cur_lo, _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__));
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(out);
}
function _M0FP211dsju_2dsudo7pubgrub7cmp__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) {
  if (a.$tag === 0) {
    if (b.$tag === 0) {
      return 0;
    } else {
      return 1;
    }
  } else {
    if (b.$tag === 0) {
      return -1;
    } else {
      if (a.$tag === 1) {
        const _Included = a;
        const _x = _Included._0;
        if (b.$tag === 1) {
          const _Included$2 = b;
          const _y = _Included$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
        } else {
          const _Excluded = b;
          const _y = _Excluded._0;
          const c = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
          return c !== 0 ? c : 1;
        }
      } else {
        const _Excluded = a;
        const _x = _Excluded._0;
        if (b.$tag === 2) {
          const _Excluded$2 = b;
          const _y = _Excluded$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
        } else {
          const _Included = b;
          const _y = _Included._0;
          const c = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
          return c !== 0 ? c : -1;
        }
      }
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub19interval__is__emptyGRP211dsju_2dsudo7pubgrub6SemVerE(iv) {
  const _bind = iv.lo;
  const _bind$2 = iv.hi;
  if (_bind.$tag === 0) {
    return false;
  } else {
    if (_bind$2.$tag === 0) {
      return false;
    } else {
      if (_bind.$tag === 1) {
        const _Included = _bind;
        const _a = _Included._0;
        if (_bind$2.$tag === 1) {
          const _Included$2 = _bind$2;
          const _b = _Included$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) > 0;
        } else {
          const _Excluded = _bind$2;
          const _b = _Excluded._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        }
      } else {
        const _Excluded = _bind;
        const _a = _Excluded._0;
        if (_bind$2.$tag === 1) {
          const _Included = _bind$2;
          const _b = _Included._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        } else {
          const _Excluded$2 = _bind$2;
          const _b = _Excluded$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        }
      }
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub7cmp__loGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) {
  if (a.$tag === 0) {
    if (b.$tag === 0) {
      return 0;
    } else {
      return -1;
    }
  } else {
    if (b.$tag === 0) {
      return 1;
    } else {
      if (a.$tag === 1) {
        const _Included = a;
        const _x = _Included._0;
        if (b.$tag === 1) {
          const _Included$2 = b;
          const _y = _Included$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
        } else {
          const _Excluded = b;
          const _y = _Excluded._0;
          const c = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
          return c !== 0 ? c : -1;
        }
      } else {
        const _Excluded = a;
        const _x = _Excluded._0;
        if (b.$tag === 2) {
          const _Excluded$2 = b;
          const _y = _Excluded$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
        } else {
          const _Included = b;
          const _y = _Included._0;
          const c = _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_x, _y);
          return c !== 0 ? c : 1;
        }
      }
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub7max__loGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) {
  return _M0FP211dsju_2dsudo7pubgrub7cmp__loGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) >= 0 ? a : b;
}
function _M0FP211dsju_2dsudo7pubgrub7min__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) {
  return _M0FP211dsju_2dsudo7pubgrub7cmp__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) <= 0 ? a : b;
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges12intersectionGRP211dsju_2dsudo7pubgrub6SemVerE(self, other) {
  const raw = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0);
  let i = 0;
  let j = 0;
  while (true) {
    if (i < self.segments.len && j < other.segments.len) {
      const _bind = self.segments;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const a = _bind.buf[_bind$2];
      const _bind$3 = other.segments;
      const _bind$4 = j;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      const b = _bind$3.buf[_bind$4];
      const iv = new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(_M0FP211dsju_2dsudo7pubgrub7max__loGRP211dsju_2dsudo7pubgrub6SemVerE(a.lo, b.lo), _M0FP211dsju_2dsudo7pubgrub7min__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a.hi, b.hi));
      if (!_M0FP211dsju_2dsudo7pubgrub19interval__is__emptyGRP211dsju_2dsudo7pubgrub6SemVerE(iv)) {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(raw, iv);
      }
      if (_M0FP211dsju_2dsudo7pubgrub7cmp__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a.hi, b.hi) <= 0) {
        i = i + 1 | 0;
      } else {
        j = j + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(raw);
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges10differenceGRP211dsju_2dsudo7pubgrub6SemVerE(self, other) {
  return _M0MP211dsju_2dsudo7pubgrub6Ranges12intersectionGRP211dsju_2dsudo7pubgrub6SemVerE(self, _M0MP211dsju_2dsudo7pubgrub6Ranges10complementGRP211dsju_2dsudo7pubgrub6SemVerE(other));
}
function _M0FP211dsju_2dsudo7pubgrub29intervals__touch__or__overlapGRP211dsju_2dsudo7pubgrub6SemVerE(left, right) {
  const _bind = left.hi;
  const _bind$2 = right.lo;
  if (_bind.$tag === 0) {
    return true;
  } else {
    if (_bind$2.$tag === 0) {
      return true;
    } else {
      if (_bind.$tag === 1) {
        const _Included = _bind;
        const _a = _Included._0;
        if (_bind$2.$tag === 1) {
          const _Included$2 = _bind$2;
          const _b = _Included$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        } else {
          const _Excluded = _bind$2;
          const _b = _Excluded._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        }
      } else {
        const _Excluded = _bind;
        const _a = _Excluded._0;
        if (_bind$2.$tag === 1) {
          const _Included = _bind$2;
          const _b = _Included._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) >= 0;
        } else {
          const _Excluded$2 = _bind$2;
          const _b = _Excluded$2._0;
          return _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(_a, _b) > 0;
        }
      }
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub7max__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) {
  return _M0FP211dsju_2dsudo7pubgrub7cmp__hiGRP211dsju_2dsudo7pubgrub6SemVerE(a, b) >= 0 ? a : b;
}
function _M0FP211dsju_2dsudo7pubgrub12canonicalizeGRP211dsju_2dsudo7pubgrub6SemVerE(raw) {
  const valid = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < raw.len) {
      if (i < 0 || i >= raw.len) {
        $panic();
      }
      if (!_M0FP211dsju_2dsudo7pubgrub19interval__is__emptyGRP211dsju_2dsudo7pubgrub6SemVerE(raw.buf[i])) {
        if (i < 0 || i >= raw.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(valid, raw.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (valid.len === 0) {
    return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0));
  }
  _M0MPC15array5Array8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(valid, (a, b) => _M0FP211dsju_2dsudo7pubgrub7cmp__loGRP211dsju_2dsudo7pubgrub6SemVerE(a.lo, b.lo));
  if (0 >= valid.len) {
    $panic();
  }
  const merged = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([valid.buf[0]], 1);
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < valid.len) {
      const _bind = merged.len - 1 | 0;
      if (_bind < 0 || _bind >= merged.len) {
        $panic();
      }
      const last = merged.buf[_bind];
      if (i < 0 || i >= valid.len) {
        $panic();
      }
      const cur = valid.buf[i];
      if (_M0FP211dsju_2dsudo7pubgrub29intervals__touch__or__overlapGRP211dsju_2dsudo7pubgrub6SemVerE(last, cur)) {
        const _bind$2 = merged.len - 1 | 0;
        const _bind$3 = new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(last.lo, _M0FP211dsju_2dsudo7pubgrub7max__hiGRP211dsju_2dsudo7pubgrub6SemVerE(last.hi, cur.hi));
        if (_bind$2 < 0 || _bind$2 >= merged.len) {
          $panic();
        }
        merged.buf[_bind$2] = _bind$3;
      } else {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(merged, cur);
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(merged);
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges5unionGRP211dsju_2dsudo7pubgrub6SemVerE(self, other) {
  const all = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.segments.len) {
      const _bind = self.segments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(all, _bind.buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < other.segments.len) {
      const _bind = other.segments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(all, _bind.buf[i]);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP211dsju_2dsudo7pubgrub12canonicalizeGRP211dsju_2dsudo7pubgrub6SemVerE(all);
}
function _M0MP211dsju_2dsudo7pubgrub4Term12intersection(self, other) {
  if (self.$tag === 0) {
    const _Positive = self;
    const _a = _Positive._0;
    if (other.$tag === 0) {
      const _Positive$2 = other;
      const _b = _Positive$2._0;
      return new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_M0MP211dsju_2dsudo7pubgrub6Ranges12intersectionGRP211dsju_2dsudo7pubgrub6SemVerE(_a, _b));
    } else {
      const _Negative = other;
      const _b = _Negative._0;
      return new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_M0MP211dsju_2dsudo7pubgrub6Ranges10differenceGRP211dsju_2dsudo7pubgrub6SemVerE(_a, _b));
    }
  } else {
    const _Negative = self;
    const _a = _Negative._0;
    if (other.$tag === 1) {
      const _Negative$2 = other;
      const _b = _Negative$2._0;
      return new _M0DTP211dsju_2dsudo7pubgrub4Term8Negative(_M0MP211dsju_2dsudo7pubgrub6Ranges5unionGRP211dsju_2dsudo7pubgrub6SemVerE(_a, _b));
    } else {
      const _Positive = other;
      const _b = _Positive._0;
      return new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_M0MP211dsju_2dsudo7pubgrub6Ranges10differenceGRP211dsju_2dsudo7pubgrub6SemVerE(_b, _a));
    }
  }
}
function _M0MP211dsju_2dsudo7pubgrub4Term5union(self, other) {
  return _M0MP211dsju_2dsudo7pubgrub4Term6negate(_M0MP211dsju_2dsudo7pubgrub4Term12intersection(_M0MP211dsju_2dsudo7pubgrub4Term6negate(self), _M0MP211dsju_2dsudo7pubgrub4Term6negate(other)));
}
function _M0MP211dsju_2dsudo7pubgrub4Term8relation(self, other) {
  return _M0MP211dsju_2dsudo7pubgrub4Term9is__empty(_M0MP211dsju_2dsudo7pubgrub4Term12intersection(self, _M0MP211dsju_2dsudo7pubgrub4Term6negate(other))) ? 0 : _M0MP211dsju_2dsudo7pubgrub4Term9is__empty(_M0MP211dsju_2dsudo7pubgrub4Term12intersection(self, other)) ? 1 : 2;
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(self) {
  if (self.segments.len === 1) {
    let _tmp;
    const _bind = self.segments;
    if (0 >= _bind.len) {
      $panic();
    }
    if (_M0IP211dsju_2dsudo7pubgrub5BoundPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_bind.buf[0].lo, _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__)) {
      const _bind$2 = self.segments;
      if (0 >= _bind$2.len) {
        $panic();
      }
      _tmp = _M0IP211dsju_2dsudo7pubgrub5BoundPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_bind$2.buf[0].hi, _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__);
    } else {
      _tmp = false;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(r) {
  if (r.segments.len === 0) {
    return "∅";
  }
  if (_M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(r)) {
    return "*";
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < r.segments.len) {
      if (i > 0) {
        const _p = " || ";
        buf.val = `${buf.val}${_p}`;
      }
      const _bind = r.segments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const iv = _bind.buf[i];
      let lo;
      let hi;
      _L: {
        _L$2: {
          const _bind$2 = iv.lo;
          const _bind$3 = iv.hi;
          switch (_bind$2.$tag) {
            case 1: {
              const _Included = _bind$2;
              const _a = _Included._0;
              switch (_bind$3.$tag) {
                case 1: {
                  const _Included$2 = _bind$3;
                  const _b = _Included$2._0;
                  if (_M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(_a, _b)) {
                    const _p = _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_a);
                    buf.val = `${buf.val}${_p}`;
                  } else {
                    lo = _bind$2;
                    hi = _bind$3;
                    break _L$2;
                  }
                  break;
                }
                case 0: {
                  const _p = `>=${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_a)}`;
                  buf.val = `${buf.val}${_p}`;
                  break;
                }
                default: {
                  lo = _bind$2;
                  hi = _bind$3;
                  break _L$2;
                }
              }
              break;
            }
            case 0: {
              switch (_bind$3.$tag) {
                case 1: {
                  const _Included$3 = _bind$3;
                  const _b$2 = _Included$3._0;
                  const _p$2 = `<=${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_b$2)}`;
                  buf.val = `${buf.val}${_p$2}`;
                  break;
                }
                case 2: {
                  const _Excluded = _bind$3;
                  const _b$3 = _Excluded._0;
                  const _p$3 = `<${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_b$3)}`;
                  buf.val = `${buf.val}${_p$3}`;
                  break;
                }
                default: {
                  lo = _bind$2;
                  hi = _bind$3;
                  break _L$2;
                }
              }
              break;
            }
            default: {
              const _Excluded$2 = _bind$2;
              const _a$2 = _Excluded$2._0;
              if (_bind$3.$tag === 0) {
                const _p$4 = `>${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_a$2)}`;
                buf.val = `${buf.val}${_p$4}`;
              } else {
                lo = _bind$2;
                hi = _bind$3;
                break _L$2;
              }
            }
          }
          break _L;
        }
        switch (lo.$tag) {
          case 1: {
            const _Included = lo;
            const _a = _Included._0;
            const _p = `>=${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_a)}`;
            buf.val = `${buf.val}${_p}`;
            break;
          }
          case 2: {
            const _Excluded = lo;
            const _a$2 = _Excluded._0;
            const _p$2 = `>${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_a$2)}`;
            buf.val = `${buf.val}${_p$2}`;
            break;
          }
        }
        const _p$3 = ", ";
        buf.val = `${buf.val}${_p$3}`;
        switch (hi.$tag) {
          case 1: {
            const _Included$2 = hi;
            const _b = _Included$2._0;
            const _p$4 = `<=${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_b)}`;
            buf.val = `${buf.val}${_p$4}`;
            break;
          }
          case 2: {
            const _Excluded$2 = hi;
            const _b$2 = _Excluded$2._0;
            const _p$5 = `<${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_b$2)}`;
            buf.val = `${buf.val}${_p$5}`;
            break;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MP211dsju_2dsudo7pubgrub4Term17format__with__pkg(self, pkg) {
  if (self.$tag === 0) {
    const _Positive = self;
    const _r = _Positive._0;
    return _M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(_r) ? pkg : `${pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)}`;
  } else {
    const _Negative = self;
    const _r = _Negative._0;
    return _M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(_r) ? `not ${pkg}` : `not ${pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)}`;
  }
}
function _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry3new() {
  return new _M0TP211dsju_2dsudo7pubgrub14MemoryRegistry(new _M0TPB5ArrayGUsRPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryEEE([], 0));
}
function _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return new _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError("empty numeric component"));
  }
  let _tmp;
  if (chars.len > 1) {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 48;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(`leading zero in numeric component: ${s}`));
  }
  let v = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const _p = chars.buf[i];
      if (!(_p >= 48 && _p <= 57)) {
        return new _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(`invalid digit in numeric component: ${s}`));
      }
      const _tmp$3 = Math.imul(v, 10) | 0;
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      v = _tmp$3 + (chars.buf[i] - 48 | 0) | 0;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(v);
}
function _M0FP211dsju_2dsudo7pubgrub11split__char(s, sep) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let start = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === sep) {
        const _bind = start;
        const _bind$2 = chars.len;
        const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        const _bind$4 = i < 0 ? 0 : i > _bind$2 ? _bind$2 : i;
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = start;
  const _bind$2 = chars.len;
  const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$2)));
  return out;
}
function _M0FP211dsju_2dsudo7pubgrub15is__all__digits(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const _p = chars.buf[i];
      if (!(_p >= 48 && _p <= 57)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(raw) {
  let s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (_M0MPC16string6String11has__prefix(s, _M0MP211dsju_2dsudo7pubgrub6SemVer5parseN6recordS1691) || _M0MPC16string6String11has__prefix(s, _M0MP211dsju_2dsudo7pubgrub6SemVer5parseN6recordS1692)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    s = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2));
  }
  if (s === "") {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError("empty version string"));
  }
  let build = "";
  const sc = _M0MPC16string6String9to__array(s);
  let plus_idx = -1;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < sc.len) {
      if (i < 0 || i >= sc.len) {
        $panic();
      }
      if (sc.buf[i] === 43) {
        plus_idx = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let without_build;
  if (plus_idx >= 0) {
    const _bind = plus_idx + 1 | 0;
    const _bind$2 = sc.len;
    const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
    build = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(sc.buf, _bind$3, _bind$2));
    if (build === "") {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError("empty build metadata"));
    }
    const _bind$4 = plus_idx;
    const _bind$5 = sc.len;
    const _bind$6 = 0 > _bind$5 ? _bind$5 : 0;
    const _bind$7 = _bind$4 < 0 ? 0 : _bind$4 > _bind$5 ? _bind$5 : _bind$4;
    without_build = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(sc.buf, _bind$6, _bind$7 > _bind$6 ? _bind$7 : _bind$6));
  } else {
    without_build = s;
  }
  const wb = _M0MPC16string6String9to__array(without_build);
  let dash_idx = -1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < wb.len) {
      if (i < 0 || i >= wb.len) {
        $panic();
      }
      if (wb.buf[i] === 45) {
        dash_idx = i;
        break;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let core_str;
  let pre_str;
  _L: {
    if (dash_idx >= 0) {
      const _bind = dash_idx;
      const _bind$2 = wb.len;
      const _bind$3 = 0 > _bind$2 ? _bind$2 : 0;
      const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
      const _tmp$3 = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(wb.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3));
      const _bind$5 = dash_idx + 1 | 0;
      const _bind$6 = wb.len;
      const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
      core_str = _tmp$3;
      pre_str = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(wb.buf, _bind$7, _bind$6));
      break _L;
    } else {
      core_str = without_build;
      pre_str = "";
      break _L;
    }
  }
  const core_parts = _M0FP211dsju_2dsudo7pubgrub11split__char(core_str, 46);
  if (core_parts.len !== 3) {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(`SemVer requires major.minor.patch, got: ${raw}`));
  }
  if (0 >= core_parts.len) {
    $panic();
  }
  const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(core_parts.buf[0]);
  let major;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    major = _ok._0;
  } else {
    return _bind;
  }
  if (1 >= core_parts.len) {
    $panic();
  }
  const _bind$2 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(core_parts.buf[1]);
  let minor;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    minor = _ok._0;
  } else {
    return _bind$2;
  }
  if (2 >= core_parts.len) {
    $panic();
  }
  const _bind$3 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(core_parts.buf[2]);
  let patch;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    patch = _ok._0;
  } else {
    return _bind$3;
  }
  const pre = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0);
  if (dash_idx >= 0) {
    if (pre_str === "") {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError("empty pre-release section"));
    }
    const pre_parts = _M0FP211dsju_2dsudo7pubgrub11split__char(pre_str, 46);
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < pre_parts.len) {
        if (i < 0 || i >= pre_parts.len) {
          $panic();
        }
        const part = pre_parts.buf[i];
        if (part === "") {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError("empty pre-release identifier"));
        }
        if (_M0FP211dsju_2dsudo7pubgrub15is__all__digits(part)) {
          const _bind$4 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(part);
          let _tmp$4;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$4 = _ok._0;
          } else {
            return _bind$4;
          }
          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(pre, new _M0DTP211dsju_2dsudo7pubgrub8PreIdent3Num(_tmp$4));
        } else {
          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(pre, new _M0DTP211dsju_2dsudo7pubgrub8PreIdent5Alpha(part));
        }
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6SemVerRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(new _M0TP211dsju_2dsudo7pubgrub6SemVer(major, minor, patch, pre, build));
}
function _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(raw) {
  let s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1734) || _M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1735)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    s = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2));
  }
  if (_M0MPC16string6String8contains(s, _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1736) || _M0MPC16string6String8contains(s, _M0FP211dsju_2dsudo7pubgrub23parse__partial__versionN6recordS1737)) {
    const _bind = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(s);
    let sv;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      sv = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: sv.major, _1: sv.minor, _2: sv.patch, _3: sv.pre });
  }
  const parts = _M0FP211dsju_2dsudo7pubgrub11split__char(s, 46);
  if (parts.len === 1) {
    if (0 >= parts.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[0]);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: _tmp, _1: undefined, _2: undefined, _3: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0) });
  }
  if (parts.len === 2) {
    let _tmp;
    if (1 >= parts.len) {
      $panic();
    }
    if (parts.buf[1] === "*") {
      _tmp = true;
    } else {
      let _tmp$2;
      if (1 >= parts.len) {
        $panic();
      }
      if (parts.buf[1] === "x") {
        _tmp$2 = true;
      } else {
        if (1 >= parts.len) {
          $panic();
        }
        _tmp$2 = parts.buf[1] === "X";
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      if (0 >= parts.len) {
        $panic();
      }
      const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[0]);
      let _tmp$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp$2 = _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: _tmp$2, _1: undefined, _2: undefined, _3: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0) });
    }
    if (0 >= parts.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[0]);
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      return _bind;
    }
    const _tmp$3 = _tmp$2;
    if (1 >= parts.len) {
      $panic();
    }
    const _bind$2 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[1]);
    let _tmp$4;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp$4 = _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: _tmp$3, _1: _tmp$4, _2: undefined, _3: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0) });
  }
  if (parts.len === 3) {
    let _tmp;
    if (2 >= parts.len) {
      $panic();
    }
    if (parts.buf[2] === "*") {
      _tmp = true;
    } else {
      let _tmp$2;
      if (2 >= parts.len) {
        $panic();
      }
      if (parts.buf[2] === "x") {
        _tmp$2 = true;
      } else {
        if (2 >= parts.len) {
          $panic();
        }
        _tmp$2 = parts.buf[2] === "X";
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      if (0 >= parts.len) {
        $panic();
      }
      const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[0]);
      let _tmp$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp$2 = _ok._0;
      } else {
        return _bind;
      }
      const _tmp$3 = _tmp$2;
      if (1 >= parts.len) {
        $panic();
      }
      const _bind$2 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[1]);
      let _tmp$4;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$4 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: _tmp$3, _1: _tmp$4, _2: undefined, _3: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0) });
    }
    if (0 >= parts.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[0]);
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      return _bind;
    }
    const _tmp$3 = _tmp$2;
    if (1 >= parts.len) {
      $panic();
    }
    const _bind$2 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[1]);
    let _tmp$4;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp$4 = _ok._0;
    } else {
      return _bind$2;
    }
    const _tmp$5 = _tmp$4;
    if (2 >= parts.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo7pubgrub18parse__nonneg__int(parts.buf[2]);
    let _tmp$6;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$6 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok({ _0: _tmp$3, _1: _tmp$5, _2: _tmp$6, _3: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0) });
  }
  return new _M0DTPC16result6ResultGUiOiOiRPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentEERP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(`invalid version requirement token: ${raw}`));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges12from__boundsGRP211dsju_2dsudo7pubgrub6SemVerE(lo, hi) {
  return _M0FP211dsju_2dsudo7pubgrub12canonicalizeGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(lo, hi)], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges7betweenGRP211dsju_2dsudo7pubgrub6SemVerE(lo, hi) {
  return _M0MP211dsju_2dsudo7pubgrub6Ranges12from__boundsGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(lo), new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(hi));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges12higher__thanGRP211dsju_2dsudo7pubgrub6SemVerE(v) {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(v), _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__)], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges11lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(v) {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__, new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(v))], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(v) {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(v), new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(v))], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges22strictly__higher__thanGRP211dsju_2dsudo7pubgrub6SemVerE(v) {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(v), _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__)], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges21strictly__lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(v) {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([new _M0TP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerE(_M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE9Unbounded__, new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Excluded(v))], 1));
}
function _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(major, minor, patch, pre, build) {
  return new _M0TP211dsju_2dsudo7pubgrub6SemVer(major, minor, patch, pre, build);
}
function _M0MP211dsju_2dsudo7pubgrub6SemVer3new(major, minor, patch, pre$46$opt, build$46$opt) {
  let pre;
  if (pre$46$opt === undefined) {
    pre = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8PreIdentE([], 0);
  } else {
    const _Some = pre$46$opt;
    pre = _Some;
  }
  let build;
  if (build$46$opt === undefined) {
    build = "";
  } else {
    const _Some = build$46$opt;
    build = _Some;
  }
  return _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(major, minor, patch, pre, build);
}
function _M0FP211dsju_2dsudo7pubgrub25parse__single__comparator(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s === "" || (s === "*" || (s === "x" || s === "X"))) {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges4fullGRP211dsju_2dsudo7pubgrub6SemVerE());
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1768)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 2 > _bind$2 ? _bind$2 : 2;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    const lo = _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _M0MPC16option6Option10unwrap__orGiE(_min_opt, 0), _M0MPC16option6Option10unwrap__orGiE(_pat_opt, 0), _pre, "");
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges12higher__thanGRP211dsju_2dsudo7pubgrub6SemVerE(lo));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1769)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 2 > _bind$2 ? _bind$2 : 2;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    if (_min_opt === undefined) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges21strictly__lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj + 1 | 0, 0, 0, undefined, undefined)));
    } else {
      const _Some = _min_opt;
      const _mn = _Some;
      if (_pat_opt === undefined) {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges21strictly__lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj, _mn + 1 | 0, 0, undefined, undefined)));
      } else {
        const _Some$2 = _pat_opt;
        const _pt = _Some$2;
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges11lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _mn, _pt, _pre, "")));
      }
    }
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1770)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 2 > _bind$2 ? _bind$2 : 2;
    const _bind$4 = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let sv;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      sv = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges10complementGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(sv)));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1771)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    const lo = _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _M0MPC16option6Option10unwrap__orGiE(_min_opt, 0), _M0MPC16option6Option10unwrap__orGiE(_pat_opt, 0), _pre, "");
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges22strictly__higher__thanGRP211dsju_2dsudo7pubgrub6SemVerE(lo));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1772)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    const hi = _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _M0MPC16option6Option10unwrap__orGiE(_min_opt, 0), _M0MPC16option6Option10unwrap__orGiE(_pat_opt, 0), _pre, "");
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges21strictly__lower__thanGRP211dsju_2dsudo7pubgrub6SemVerE(hi));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1773)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 2 > _bind$2 ? _bind$2 : 2;
    const _bind$4 = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let sv;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      sv = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(sv));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1774)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let sv;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      sv = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(sv));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1775)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    const mn = _M0MPC16option6Option10unwrap__orGiE(_min_opt, 0);
    const pt = _M0MPC16option6Option10unwrap__orGiE(_pat_opt, 0);
    const lo = _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, mn, pt, _pre, "");
    let hi;
    if (_maj > 0) {
      hi = _M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj + 1 | 0, 0, 0, undefined, undefined);
    } else {
      _L: {
        _L$2: {
          if (mn > 0) {
            break _L$2;
          } else {
            if (_min_opt === undefined) {
              break _L$2;
            } else {
              hi = _pat_opt === undefined ? _M0MP211dsju_2dsudo7pubgrub6SemVer3new(0, 1, 0, undefined, undefined) : _M0MP211dsju_2dsudo7pubgrub6SemVer3new(0, 0, pt + 1 | 0, undefined, undefined);
            }
          }
          break _L;
        }
        hi = _min_opt === undefined ? _M0MP211dsju_2dsudo7pubgrub6SemVer3new(1, 0, 0, undefined, undefined) : _M0MP211dsju_2dsudo7pubgrub6SemVer3new(0, mn + 1 | 0, 0, undefined, undefined);
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges7betweenGRP211dsju_2dsudo7pubgrub6SemVerE(lo, hi));
  }
  if (_M0MPC16string6String11has__prefix(s, _M0FP211dsju_2dsudo7pubgrub25parse__single__comparatorN6recordS1776)) {
    const _bind = _M0MPC16string6String9to__array(s);
    const _bind$2 = _bind.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, _bind$3, _bind$2)));
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _maj = _bind$5._0;
    const _min_opt = _bind$5._1;
    const _pat_opt = _bind$5._2;
    const _pre = _bind$5._3;
    const lo = _M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _M0MPC16option6Option10unwrap__orGiE(_min_opt, 0), _M0MPC16option6Option10unwrap__orGiE(_pat_opt, 0), _pre, "");
    let hi;
    if (_min_opt === undefined) {
      hi = _M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj + 1 | 0, 0, 0, undefined, undefined);
    } else {
      const _Some = _min_opt;
      const _mn = _Some;
      hi = _M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj, _mn + 1 | 0, 0, undefined, undefined);
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges7betweenGRP211dsju_2dsudo7pubgrub6SemVerE(lo, hi));
  }
  const _bind = _M0FP211dsju_2dsudo7pubgrub23parse__partial__version(s);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _maj = _bind$2._0;
  const _min_opt = _bind$2._1;
  const _pat_opt = _bind$2._2;
  const _pre = _bind$2._3;
  if (_min_opt === undefined) {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges7betweenGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj, 0, 0, undefined, undefined), _M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj + 1 | 0, 0, 0, undefined, undefined)));
  } else {
    const _Some = _min_opt;
    const _mn = _Some;
    if (_pat_opt === undefined) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges7betweenGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj, _mn, 0, undefined, undefined), _M0MP211dsju_2dsudo7pubgrub6SemVer3new(_maj, _mn + 1 | 0, 0, undefined, undefined)));
    } else {
      const _Some$2 = _pat_opt;
      const _pt = _Some$2;
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(_M0MP211dsju_2dsudo7pubgrub6SemVer11new_2einner(_maj, _mn, _pt, _pre, "")));
    }
  }
}
function _M0MP211dsju_2dsudo7pubgrub6Ranges5emptyGRP211dsju_2dsudo7pubgrub6SemVerE() {
  return new _M0TP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerE(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub8IntervalGRP211dsju_2dsudo7pubgrub6SemVerEE([], 0));
}
function _M0FP211dsju_2dsudo7pubgrub20parse__semver__range(req) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(req, undefined));
  if (trimmed === "" || trimmed === "*") {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub6Ranges4fullGRP211dsju_2dsudo7pubgrub6SemVerE());
  }
  const chars = _M0MPC16string6String9to__array(trimmed);
  const or_parts = new _M0TPB5ArrayGsE([], 0);
  let start = 0;
  let i = 0;
  while (true) {
    if (i < chars.len) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 124) {
        let _tmp$2;
        if ((i + 1 | 0) < chars.len) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 124;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _bind$2 = start;
        const _bind$3 = i;
        const _bind$4 = chars.len;
        const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
        const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(or_parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5)));
        i = i + 2 | 0;
        start = i;
      } else {
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  const _bind = start;
  const _bind$2 = chars.len;
  const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(or_parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$2)));
  let union_acc = _M0MP211dsju_2dsudo7pubgrub6Ranges5emptyGRP211dsju_2dsudo7pubgrub6SemVerE();
  let _tmp = 0;
  while (true) {
    const p = _tmp;
    if (p < or_parts.len) {
      if (p < 0 || p >= or_parts.len) {
        $panic();
      }
      const and_parts = _M0FP211dsju_2dsudo7pubgrub11split__char(or_parts.buf[p], 44);
      let inter_acc = _M0MP211dsju_2dsudo7pubgrub6Ranges4fullGRP211dsju_2dsudo7pubgrub6SemVerE();
      let _tmp$2 = 0;
      while (true) {
        const q = _tmp$2;
        if (q < and_parts.len) {
          if (q < 0 || q >= and_parts.len) {
            $panic();
          }
          const _bind$4 = _M0FP211dsju_2dsudo7pubgrub25parse__single__comparator(and_parts.buf[q]);
          let comp;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            comp = _ok._0;
          } else {
            return _bind$4;
          }
          inter_acc = _M0MP211dsju_2dsudo7pubgrub6Ranges12intersectionGRP211dsju_2dsudo7pubgrub6SemVerE(inter_acc, comp);
          _tmp$2 = q + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      union_acc = _M0MP211dsju_2dsudo7pubgrub6Ranges5unionGRP211dsju_2dsudo7pubgrub6SemVerE(union_acc, inter_acc);
      _tmp = p + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerERP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(union_acc);
}
function _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry17add__version__raw(self, pkg, version, deps) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.packages.len) {
      const _bind = self.packages;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i]._0 === pkg) {
        const _bind$2 = self.packages;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const entries = _bind$2.buf[i]._1;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < entries.len) {
            if (j < 0 || j >= entries.len) {
              $panic();
            }
            if (_M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(entries.buf[j].version, version)) {
              const _bind$3 = new _M0TP211dsju_2dsudo7pubgrub15PkgVersionEntry(version, deps);
              if (j < 0 || j >= entries.len) {
                $panic();
              }
              entries.buf[j] = _bind$3;
              return undefined;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(entries, new _M0TP211dsju_2dsudo7pubgrub15PkgVersionEntry(version, deps));
        _M0MPC15array5Array8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(entries, (a, b) => _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(a.version, b.version));
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self.packages, { _0: pkg, _1: new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE([new _M0TP211dsju_2dsudo7pubgrub15PkgVersionEntry(version, deps)], 1) });
}
function _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry12add__version(self, pkg, ver_str, deps) {
  const _bind = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(ver_str);
  let version;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    version = _ok._0;
  } else {
    return _bind;
  }
  const parsed_deps = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub13DepConstraintE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < deps.len) {
      if (i < 0 || i >= deps.len) {
        $panic();
      }
      const _tmp$2 = deps.buf[i]._0;
      if (i < 0 || i >= deps.len) {
        $panic();
      }
      const _bind$2 = _M0FP211dsju_2dsudo7pubgrub20parse__semver__range(deps.buf[i]._1);
      let _tmp$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$3 = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(parsed_deps, new _M0TP211dsju_2dsudo7pubgrub13DepConstraint(_tmp$2, _tmp$3));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(_M0MP211dsju_2dsudo7pubgrub14MemoryRegistry17add__version__raw(self, pkg, version, parsed_deps));
}
function _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry13get__versions(self, pkg) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.packages.len) {
      const _bind = self.packages;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i]._0 === pkg) {
        const _bind$2 = self.packages;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[i]._1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE([], 0);
}
function _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry18matching__versions(self, pkg, range) {
  const all = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry13get__versions(self, pkg);
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < all.len) {
      if (i < 0 || i >= all.len) {
        $panic();
      }
      if (_M0MP211dsju_2dsudo7pubgrub6Ranges8containsGRP211dsju_2dsudo7pubgrub6SemVerE(range, all.buf[i].version)) {
        if (i < 0 || i >= all.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, all.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP211dsju_2dsudo7pubgrub10Assignment12is__decision(self) {
  if (self.$tag === 0) {
    return true;
  } else {
    return false;
  }
}
function _M0MP211dsju_2dsudo7pubgrub10Assignment5level(self) {
  if (self.$tag === 0) {
    const _Decision = self;
    return _Decision._2;
  } else {
    const _Derivation = self;
    return _Derivation._3;
  }
}
function _M0MP211dsju_2dsudo7pubgrub10Assignment4term(self) {
  if (self.$tag === 0) {
    const _Decision = self;
    const _v = _Decision._1;
    return new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(_v));
  } else {
    const _Derivation = self;
    return _Derivation._1;
  }
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(self, id) {
  const _bind = self.items;
  if (id < 0 || id >= _bind.len) {
    $panic();
  }
  return _bind.buf[id];
}
function _M0FP211dsju_2dsudo7pubgrub8lex__cmp(a, b) {
  const ca = _M0MPC16string6String9to__array(a);
  const cb = _M0MPC16string6String9to__array(b);
  const n = ca.len < cb.len ? ca.len : cb.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= ca.len) {
        $panic();
      }
      const _tmp$2 = ca.buf[i];
      if (i < 0 || i >= cb.len) {
        $panic();
      }
      if (_tmp$2 !== cb.buf[i]) {
        if (i < 0 || i >= ca.len) {
          $panic();
        }
        const _tmp$3 = ca.buf[i];
        if (i < 0 || i >= cb.len) {
          $panic();
        }
        return _tmp$3 - cb.buf[i] | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ca.len - cb.len | 0;
}
function _M0FP211dsju_2dsudo7pubgrub16canonical__terms(raw) {
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < raw.len) {
      _L: {
        if (i < 0 || i >= raw.len) {
          $panic();
        }
        const it = raw.buf[i];
        if (_M0MP211dsju_2dsudo7pubgrub4Term13is__universal(it.term)) {
          break _L;
        }
        let merged = false;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < out.len) {
            if (j < 0 || j >= out.len) {
              $panic();
            }
            if (out.buf[j].pkg === it.pkg) {
              const _tmp$3 = it.pkg;
              if (j < 0 || j >= out.len) {
                $panic();
              }
              const _bind = new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(_tmp$3, _M0MP211dsju_2dsudo7pubgrub4Term12intersection(out.buf[j].term, it.term));
              if (j < 0 || j >= out.len) {
                $panic();
              }
              out.buf[j] = _bind;
              merged = true;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!merged) {
          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, it);
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(out, (a, b) => _M0FP211dsju_2dsudo7pubgrub8lex__cmp(a.pkg, b.pkg));
  return out;
}
function _M0MP211dsju_2dsudo7pubgrub15Incompatibility9get__term(self, pkg) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.terms.len) {
      const _bind = self.terms;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i].pkg === pkg) {
        const _bind$2 = self.terms;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[i].term;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore13resolve__pair(self, id1, id2, pivot_pkg) {
  const _bind = self.items;
  if (id1 < 0 || id1 >= _bind.len) {
    $panic();
  }
  const inc1 = _bind.buf[id1];
  const _bind$2 = self.items;
  if (id2 < 0 || id2 >= _bind$2.len) {
    $panic();
  }
  const inc2 = _bind$2.buf[id2];
  const combined = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < inc1.terms.len) {
      const _bind$3 = inc1.terms;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const t = _bind$3.buf[i];
      const _p = t.pkg;
      if (!(_p === pivot_pkg)) {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(combined, t);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < inc2.terms.len) {
      const _bind$3 = inc2.terms;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const t = _bind$3.buf[i];
      const _p = t.pkg;
      if (!(_p === pivot_pkg)) {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(combined, t);
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = _M0MP211dsju_2dsudo7pubgrub15Incompatibility9get__term(inc1, pivot_pkg);
  const _bind$4 = _M0MP211dsju_2dsudo7pubgrub15Incompatibility9get__term(inc2, pivot_pkg);
  if (_bind$3 === undefined) {
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const _t2 = _Some;
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(combined, new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pivot_pkg, _t2));
    }
  } else {
    const _Some = _bind$3;
    const _t1 = _Some;
    if (_bind$4 === undefined) {
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(combined, new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pivot_pkg, _t1));
    } else {
      const _Some$2 = _bind$4;
      const _t2 = _Some$2;
      const u = _M0MP211dsju_2dsudo7pubgrub4Term5union(_t1, _t2);
      if (!_M0MP211dsju_2dsudo7pubgrub4Term13is__universal(u)) {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(combined, new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pivot_pkg, u));
      }
    }
  }
  const terms = _M0FP211dsju_2dsudo7pubgrub16canonical__terms(combined);
  const id = self.items.len;
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self.items, new _M0TP211dsju_2dsudo7pubgrub15Incompatibility(id, terms, new _M0DTP211dsju_2dsudo7pubgrub12IncompatKind7Derived(id1, id2)));
  return id;
}
function _M0MP211dsju_2dsudo7pubgrub15Incompatibility11is__failure(self, root) {
  if (self.terms.len === 0) {
    return true;
  }
  if (self.terms.len === 1) {
    const _bind = self.terms;
    if (0 >= _bind.len) {
      $panic();
    }
    return _bind.buf[0].pkg === root;
  } else {
    return false;
  }
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution9backtrack(self, target_level) {
  const kept = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub10AssignmentE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_M0MP211dsju_2dsudo7pubgrub10Assignment5level(_bind.buf[i]) <= target_level) {
        const _bind$2 = self.assignments;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(kept, _bind$2.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.assignments = kept;
  self.decision_level = target_level;
}
function _M0MP211dsju_2dsudo7pubgrub10Assignment3pkg(self) {
  if (self.$tag === 0) {
    const _Decision = self;
    return _Decision._0;
  } else {
    const _Derivation = self;
    return _Derivation._0;
  }
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution16satisfier__index(self, pkg, target_term) {
  let acc = undefined;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const a = _bind.buf[i];
      if (_M0MP211dsju_2dsudo7pubgrub10Assignment3pkg(a) === pkg) {
        const _bind$2 = acc;
        let _tmp$2;
        if (_bind$2 === undefined) {
          _tmp$2 = _M0MP211dsju_2dsudo7pubgrub10Assignment4term(a);
        } else {
          const _Some = _bind$2;
          const _prev = _Some;
          _tmp$2 = _M0MP211dsju_2dsudo7pubgrub4Term12intersection(_prev, _M0MP211dsju_2dsudo7pubgrub10Assignment4term(a));
        }
        acc = _tmp$2;
        const _bind$3 = acc;
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _t = _Some;
          if (_M0IP211dsju_2dsudo7pubgrub11SetRelationPB2Eq5equal(_M0MP211dsju_2dsudo7pubgrub4Term8relation(_t, target_term), 0)) {
            return i;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP211dsju_2dsudo7pubgrub17resolve__conflict(sol, store, root, start_incompat_id) {
  let cur_id = start_incompat_id;
  while (true) {
    const cur = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, cur_id);
    if (_M0MP211dsju_2dsudo7pubgrub15Incompatibility11is__failure(cur, root)) {
      return undefined;
    }
    let most_recent_pkg = "";
    let most_recent_term = new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(_M0MP211dsju_2dsudo7pubgrub6Ranges5emptyGRP211dsju_2dsudo7pubgrub6SemVerE());
    let most_recent_idx = -1;
    let prev_level = 1;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < cur.terms.len) {
        const _bind = cur.terms;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const it = _bind.buf[i];
        const idx = _M0MP211dsju_2dsudo7pubgrub15PartialSolution16satisfier__index(sol, it.pkg, it.term);
        if (idx > most_recent_idx) {
          if (most_recent_idx >= 0) {
            const _bind$2 = sol.assignments;
            const _bind$3 = most_recent_idx;
            if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
              $panic();
            }
            const lvl = _M0MP211dsju_2dsudo7pubgrub10Assignment5level(_bind$2.buf[_bind$3]);
            if (lvl > prev_level) {
              prev_level = lvl;
            }
          }
          most_recent_idx = idx;
          most_recent_pkg = it.pkg;
          most_recent_term = it.term;
        } else {
          if (idx >= 0) {
            const _bind$2 = sol.assignments;
            if (idx < 0 || idx >= _bind$2.len) {
              $panic();
            }
            const lvl = _M0MP211dsju_2dsudo7pubgrub10Assignment5level(_bind$2.buf[idx]);
            if (lvl > prev_level) {
              prev_level = lvl;
            }
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (most_recent_idx < 0) {
      return undefined;
    }
    const _bind = sol.assignments;
    const _bind$2 = most_recent_idx;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const satisfier = _bind.buf[_bind$2];
    const satisfier_level = _M0MP211dsju_2dsudo7pubgrub10Assignment5level(satisfier);
    const diff = _M0MP211dsju_2dsudo7pubgrub4Term12intersection(most_recent_term, _M0MP211dsju_2dsudo7pubgrub4Term6negate(_M0MP211dsju_2dsudo7pubgrub10Assignment4term(satisfier)));
    if (!_M0MP211dsju_2dsudo7pubgrub4Term9is__empty(diff)) {
      const rem_idx = _M0MP211dsju_2dsudo7pubgrub15PartialSolution16satisfier__index(sol, most_recent_pkg, most_recent_term);
      if (rem_idx >= 0 && rem_idx < most_recent_idx) {
        const _bind$3 = sol.assignments;
        if (rem_idx < 0 || rem_idx >= _bind$3.len) {
          $panic();
        }
        const lvl = _M0MP211dsju_2dsudo7pubgrub10Assignment5level(_bind$3.buf[rem_idx]);
        if (lvl > prev_level) {
          prev_level = lvl;
        }
      }
    }
    if (_M0MP211dsju_2dsudo7pubgrub10Assignment12is__decision(satisfier) || prev_level < satisfier_level) {
      _M0MP211dsju_2dsudo7pubgrub15PartialSolution9backtrack(sol, prev_level);
      return cur_id;
    }
    if (satisfier.$tag === 1) {
      const _Derivation = satisfier;
      const _cause_id = _Derivation._2;
      const next_id = _M0MP211dsju_2dsudo7pubgrub13IncompatStore13resolve__pair(store, cur_id, _cause_id, most_recent_pkg);
      if (next_id === cur_id) {
        _M0MP211dsju_2dsudo7pubgrub15PartialSolution9backtrack(sol, satisfier_level > 1 ? satisfier_level - 1 | 0 : 1);
        return cur_id;
      }
      cur_id = next_id;
    } else {
      _M0MP211dsju_2dsudo7pubgrub15PartialSolution9backtrack(sol, prev_level);
      return cur_id;
    }
    continue;
  }
}
function _M0FP211dsju_2dsudo7pubgrub22entry__has__exact__dep(entry, dep_pkg, dep_range) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < entry.deps.len) {
      let _tmp$2;
      const _bind = entry.deps;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i].dep_pkg === dep_pkg) {
        const _bind$2 = entry.deps;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _tmp$2 = _M0IP211dsju_2dsudo7pubgrub6RangesPB2Eq5equalGRP211dsju_2dsudo7pubgrub6SemVerE(_bind$2.buf[i].range, dep_range);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP211dsju_2dsudo7pubgrub22generalize__dep__range(registry, pkg, picked_ver, dep) {
  const all_vers = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry13get__versions(registry, pkg);
  let idx = -1;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < all_vers.len) {
      if (i < 0 || i >= all_vers.len) {
        $panic();
      }
      if (_M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(all_vers.buf[i].version, picked_ver)) {
        idx = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (idx < 0) {
    return _M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(picked_ver);
  }
  let lo = idx;
  while (true) {
    let _tmp$2;
    if (lo > 0) {
      const _bind = lo - 1 | 0;
      if (_bind < 0 || _bind >= all_vers.len) {
        $panic();
      }
      _tmp$2 = _M0FP211dsju_2dsudo7pubgrub22entry__has__exact__dep(all_vers.buf[_bind], dep.dep_pkg, dep.range);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      lo = lo - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let hi = idx;
  while (true) {
    let _tmp$2;
    if ((hi + 1 | 0) < all_vers.len) {
      const _bind = hi + 1 | 0;
      if (_bind < 0 || _bind >= all_vers.len) {
        $panic();
      }
      _tmp$2 = _M0FP211dsju_2dsudo7pubgrub22entry__has__exact__dep(all_vers.buf[_bind], dep.dep_pkg, dep.range);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      hi = hi + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (lo === hi) {
    return _M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(picked_ver);
  } else {
    const _bind = lo;
    if (_bind < 0 || _bind >= all_vers.len) {
      $panic();
    }
    const _tmp$2 = new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(all_vers.buf[_bind].version);
    const _bind$2 = hi;
    if (_bind$2 < 0 || _bind$2 >= all_vers.len) {
      $panic();
    }
    return _M0MP211dsju_2dsudo7pubgrub6Ranges12from__boundsGRP211dsju_2dsudo7pubgrub6SemVerE(_tmp$2, new _M0DTP211dsju_2dsudo7pubgrub5BoundGRP211dsju_2dsudo7pubgrub6SemVerE8Included(all_vers.buf[_bind$2].version));
  }
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore3add(self, raw_terms, kind) {
  const terms = _M0FP211dsju_2dsudo7pubgrub16canonical__terms(raw_terms);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.items.len) {
      const _bind = self.items;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub12IncompatTermE(_bind.buf[i].terms, terms)) {
        const _bind$2 = self.items;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[i].id;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const id = self.items.len;
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self.items, new _M0TP211dsju_2dsudo7pubgrub15Incompatibility(id, terms, kind));
  return id;
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore15add__dependency(self, pkg, pkg_range, dep, dep_range) {
  if (pkg === dep) {
    const bad = _M0MP211dsju_2dsudo7pubgrub6Ranges10differenceGRP211dsju_2dsudo7pubgrub6SemVerE(pkg_range, dep_range);
    return _M0MP211dsju_2dsudo7pubgrub13IncompatStore3add(self, new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pkg, new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(bad))], 1), new _M0DTP211dsju_2dsudo7pubgrub12IncompatKind16FromDependencyOf(pkg, pkg_range, dep, dep_range));
  }
  return _M0MP211dsju_2dsudo7pubgrub13IncompatStore3add(self, new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pkg, new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(pkg_range)), new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(dep, new _M0DTP211dsju_2dsudo7pubgrub4Term8Negative(dep_range))], 2), new _M0DTP211dsju_2dsudo7pubgrub12IncompatKind16FromDependencyOf(pkg, pkg_range, dep, dep_range));
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore17add__no__versions(self, pkg, range) {
  return _M0MP211dsju_2dsudo7pubgrub13IncompatStore3add(self, new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(pkg, new _M0DTP211dsju_2dsudo7pubgrub4Term8Positive(range))], 1), new _M0DTP211dsju_2dsudo7pubgrub12IncompatKind10NoVersions(pkg, range));
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore14add__not__root(self, root, ver) {
  return _M0MP211dsju_2dsudo7pubgrub13IncompatStore3add(self, new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub12IncompatTermE([new _M0TP211dsju_2dsudo7pubgrub12IncompatTerm(root, new _M0DTP211dsju_2dsudo7pubgrub4Term8Negative(_M0MP211dsju_2dsudo7pubgrub6Ranges9singletonGRP211dsju_2dsudo7pubgrub6SemVerE(ver)))], 1), new _M0DTP211dsju_2dsudo7pubgrub12IncompatKind7NotRoot(root, ver));
}
function _M0MP211dsju_2dsudo7pubgrub13IncompatStore3new() {
  return new _M0TP211dsju_2dsudo7pubgrub13IncompatStore(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15IncompatibilityE([], 0));
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution15add__derivation(self, pkg, term, cause_id) {
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self.assignments, new _M0DTP211dsju_2dsudo7pubgrub10Assignment10Derivation(pkg, term, cause_id, self.decision_level));
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution6decide(self, pkg, ver) {
  self.decision_level = self.decision_level + 1 | 0;
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(self.assignments, new _M0DTP211dsju_2dsudo7pubgrub10Assignment8Decision(pkg, ver, self.decision_level));
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution18extract__decisions(self) {
  const out = new _M0TPB5ArrayGUsRP211dsju_2dsudo7pubgrub6SemVerEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[i];
      if (_bind$2.$tag === 0) {
        const _Decision = _bind$2;
        const _p = _Decision._0;
        const _v = _Decision._1;
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, { _0: _p, _1: _v });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE(out, (a, b) => _M0FP211dsju_2dsudo7pubgrub8lex__cmp(a._0, b._0));
  return out;
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution3new() {
  return new _M0TP211dsju_2dsudo7pubgrub15PartialSolution(new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub10AssignmentE([], 0), 0);
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution13current__term(self, pkg) {
  let acc = undefined;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const a = _bind.buf[i];
      if (_M0MP211dsju_2dsudo7pubgrub10Assignment3pkg(a) === pkg) {
        const _bind$2 = acc;
        let _tmp$2;
        if (_bind$2 === undefined) {
          _tmp$2 = _M0MP211dsju_2dsudo7pubgrub10Assignment4term(a);
        } else {
          const _Some = _bind$2;
          const _prev = _Some;
          _tmp$2 = _M0MP211dsju_2dsudo7pubgrub4Term12intersection(_prev, _M0MP211dsju_2dsudo7pubgrub10Assignment4term(a));
        }
        acc = _tmp$2;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution8relation(self, incompat) {
  let unsat_pkg = undefined;
  let unsat_term = undefined;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < incompat.terms.len) {
      const _bind = incompat.terms;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const it = _bind.buf[i];
      const _bind$2 = _M0MP211dsju_2dsudo7pubgrub15PartialSolution13current__term(self, it.pkg);
      let rel;
      if (_bind$2 === undefined) {
        rel = 2;
      } else {
        const _Some = _bind$2;
        const _cur = _Some;
        rel = _M0MP211dsju_2dsudo7pubgrub4Term8relation(_cur, it.term);
      }
      switch (rel) {
        case 1: {
          return _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelContradicted__;
        }
        case 0: {
          break;
        }
        default: {
          const _bind$3 = unsat_pkg;
          if (_bind$3 === undefined) {
            unsat_pkg = it.pkg;
            unsat_term = it.term;
          } else {
            return _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive__;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = unsat_pkg;
  const _bind$2 = unsat_term;
  if (_bind === undefined) {
    return _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied__;
  } else {
    const _Some = _bind;
    const _p = _Some;
    if (_bind$2 === undefined) {
      return _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation15RelInconclusive__;
    } else {
      const _Some$2 = _bind$2;
      const _t = _Some$2;
      return new _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation18RelAlmostSatisfied(_p, _t);
    }
  }
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution13has__decision(self, pkg) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[i];
      if (_bind$2.$tag === 0) {
        const _Decision = _bind$2;
        const _p = _Decision._0;
        if (_p === pkg) {
          return true;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP211dsju_2dsudo7pubgrub15PartialSolution29undecided__positive__packages(self) {
  const seen = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.assignments.len) {
      const _bind = self.assignments;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const p = _M0MP211dsju_2dsudo7pubgrub10Assignment3pkg(_bind.buf[i]);
      if (!_M0MPC15array5Array8containsGsE(seen, p)) {
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(seen, p);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGUsRP211dsju_2dsudo7pubgrub6RangesGRP211dsju_2dsudo7pubgrub6SemVerEEE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < seen.len) {
      if (i < 0 || i >= seen.len) {
        $panic();
      }
      const p = seen.buf[i];
      if (!_M0MP211dsju_2dsudo7pubgrub15PartialSolution13has__decision(self, p)) {
        const _bind = _M0MP211dsju_2dsudo7pubgrub15PartialSolution13current__term(self, p);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _x = _Some;
          if (_x.$tag === 0) {
            const _Positive = _x;
            const _r = _Positive._0;
            _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, { _0: p, _1: _r });
          }
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211dsju_2dsudo7pubgrub13solve_2einner(registry, root_pkg, root_ver, strategy) {
  const store = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3new();
  const sol = _M0MP211dsju_2dsudo7pubgrub15PartialSolution3new();
  let decisions = 0;
  let conflicts = 0;
  let backjumps = 0;
  let learned = 0;
  _M0MP211dsju_2dsudo7pubgrub13IncompatStore14add__not__root(store, root_pkg, root_ver);
  const changed = new _M0TPB5ArrayGsE([root_pkg], 1);
  const added_deps = new _M0TPB5ArrayGsE([], 0);
  while (true) {
    while (true) {
      if (changed.len > 0) {
        const _p = _M0MPC15array5Array3popGsE(changed);
        let pkg;
        if (_p === undefined) {
          pkg = $panic();
        } else {
          const _p$2 = _p;
          pkg = _p$2;
        }
        let i = store.items.len - 1 | 0;
        _L: while (true) {
          if (i >= 0) {
            const incompat = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, i);
            const _bind = _M0MP211dsju_2dsudo7pubgrub15Incompatibility9get__term(incompat, pkg);
            if (_bind === undefined) {
            } else {
              const _bind$2 = _M0MP211dsju_2dsudo7pubgrub15PartialSolution8relation(sol, incompat);
              switch (_bind$2.$tag) {
                case 0: {
                  conflicts = conflicts + 1 | 0;
                  const prev_lvl = sol.decision_level;
                  const _bind$3 = _M0FP211dsju_2dsudo7pubgrub17resolve__conflict(sol, store, root_pkg, incompat.id);
                  if (_bind$3 === undefined) {
                    return new _M0DTP211dsju_2dsudo7pubgrub11SolveResult10NoSolution(new _M0TP211dsju_2dsudo7pubgrub14ConflictReport(store.items.len - 1 | 0, store, new _M0TP211dsju_2dsudo7pubgrub10SolveStats(decisions, conflicts, backjumps, learned)));
                  } else {
                    const _Some = _bind$3;
                    const _learned_id = _Some;
                    learned = learned + 1 | 0;
                    if (sol.decision_level < prev_lvl) {
                      backjumps = backjumps + 1 | 0;
                    }
                    const learned_inc = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, _learned_id);
                    const _bind$4 = _M0MP211dsju_2dsudo7pubgrub15PartialSolution8relation(sol, learned_inc);
                    switch (_bind$4.$tag) {
                      case 2: {
                        const _RelAlmostSatisfied = _bind$4;
                        const _u_pkg = _RelAlmostSatisfied._0;
                        const _u_term = _RelAlmostSatisfied._1;
                        _M0MP211dsju_2dsudo7pubgrub15PartialSolution15add__derivation(sol, _u_pkg, _M0MP211dsju_2dsudo7pubgrub4Term6negate(_u_term), _learned_id);
                        _M0MPC15array5Array5clearGsE(changed);
                        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, _u_pkg);
                        break _L;
                      }
                      case 0: {
                        if (_M0MP211dsju_2dsudo7pubgrub15Incompatibility11is__failure(learned_inc, root_pkg)) {
                          return new _M0DTP211dsju_2dsudo7pubgrub11SolveResult10NoSolution(new _M0TP211dsju_2dsudo7pubgrub14ConflictReport(_learned_id, store, new _M0TP211dsju_2dsudo7pubgrub10SolveStats(decisions, conflicts, backjumps, learned)));
                        } else {
                          _M0MPC15array5Array5clearGsE(changed);
                          const _bind$5 = learned_inc.terms;
                          if (0 >= _bind$5.len) {
                            $panic();
                          }
                          _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, _bind$5.buf[0].pkg);
                          break _L;
                        }
                      }
                      default: {
                        _M0MPC15array5Array5clearGsE(changed);
                        let _tmp = 0;
                        while (true) {
                          const t = _tmp;
                          if (t < learned_inc.terms.len) {
                            const _bind$5 = learned_inc.terms;
                            if (t < 0 || t >= _bind$5.len) {
                              $panic();
                            }
                            _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, _bind$5.buf[t].pkg);
                            _tmp = t + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        break _L;
                      }
                    }
                  }
                }
                case 2: {
                  const _RelAlmostSatisfied = _bind$2;
                  const _u_pkg = _RelAlmostSatisfied._0;
                  const _u_term = _RelAlmostSatisfied._1;
                  _M0MP211dsju_2dsudo7pubgrub15PartialSolution15add__derivation(sol, _u_pkg, _M0MP211dsju_2dsudo7pubgrub4Term6negate(_u_term), incompat.id);
                  if (!_M0MPC15array5Array8containsGsE(changed, _u_pkg)) {
                    _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, _u_pkg);
                  }
                  break;
                }
              }
            }
            i = i - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      } else {
        break;
      }
    }
    const undecided = _M0MP211dsju_2dsudo7pubgrub15PartialSolution29undecided__positive__packages(sol);
    if (undecided.len === 0) {
      return new _M0DTP211dsju_2dsudo7pubgrub11SolveResult6Solved(_M0MP211dsju_2dsudo7pubgrub15PartialSolution18extract__decisions(sol), new _M0TP211dsju_2dsudo7pubgrub10SolveStats(decisions, conflicts, backjumps, learned));
    }
    let chosen_pkg = "";
    let chosen_range = _M0MP211dsju_2dsudo7pubgrub6Ranges5emptyGRP211dsju_2dsudo7pubgrub6SemVerE();
    let chosen_candidates = new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub15PkgVersionEntryE([], 0);
    let best_count = 2147483647;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < undecided.len) {
        if (i < 0 || i >= undecided.len) {
          $panic();
        }
        const _bind = undecided.buf[i];
        const _p = _bind._0;
        const _r = _bind._1;
        const cands = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry18matching__versions(registry, _p, _r);
        if (cands.len < best_count) {
          best_count = cands.len;
          chosen_pkg = _p;
          chosen_range = _r;
          chosen_candidates = cands;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (chosen_candidates.len === 0) {
      _M0MP211dsju_2dsudo7pubgrub13IncompatStore17add__no__versions(store, chosen_pkg, chosen_range);
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, chosen_pkg);
      continue;
    }
    let picked;
    if (strategy === 0) {
      const _bind = chosen_candidates;
      const _bind$2 = chosen_candidates.len - 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      picked = _bind.buf[_bind$2];
    } else {
      const _bind = chosen_candidates;
      if (0 >= _bind.len) {
        $panic();
      }
      picked = _bind.buf[0];
    }
    const key = `${chosen_pkg}@${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(picked.version)}`;
    let conflict_added = false;
    if (!_M0MPC15array5Array8containsGsE(added_deps, key)) {
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(added_deps, key);
      let _tmp$2 = 0;
      while (true) {
        const d = _tmp$2;
        if (d < picked.deps.len) {
          const _bind = picked.deps;
          if (d < 0 || d >= _bind.len) {
            $panic();
          }
          const dep = _bind.buf[d];
          const p_range = _M0FP211dsju_2dsudo7pubgrub22generalize__dep__range(registry, chosen_pkg, picked.version, dep);
          const dep_inc_id = _M0MP211dsju_2dsudo7pubgrub13IncompatStore15add__dependency(store, chosen_pkg, p_range, dep.dep_pkg, dep.range);
          const dep_inc = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, dep_inc_id);
          if (_M0IP211dsju_2dsudo7pubgrub16IncompatRelationPB2Eq5equal(_M0MP211dsju_2dsudo7pubgrub15PartialSolution8relation(sol, dep_inc), _M0DTP211dsju_2dsudo7pubgrub16IncompatRelation12RelSatisfied__)) {
            conflict_added = true;
          }
          _tmp$2 = d + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (conflict_added) {
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, chosen_pkg);
    } else {
      decisions = decisions + 1 | 0;
      _M0MP211dsju_2dsudo7pubgrub15PartialSolution6decide(sol, chosen_pkg, picked.version);
      _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(changed, chosen_pkg);
    }
    continue;
  }
}
function _M0IP211dsju_2dsudo7pubgrub11SemVerErrorPB4Show6output(self, logger) {
  const _SemVerError = self;
  const _msg = _SemVerError._0;
  logger.method_table.method_0(logger.self, `SemVerError: ${_msg}`);
}
function _M0IP211dsju_2dsudo7pubgrub8PreIdentPB7Compare7compare(self, other) {
  if (self.$tag === 0) {
    const _Num = self;
    const _a = _Num._0;
    if (other.$tag === 0) {
      const _Num$2 = other;
      const _b = _Num$2._0;
      return $compare_int(_a, _b);
    } else {
      return -1;
    }
  } else {
    const _Alpha = self;
    if (other.$tag === 0) {
      return 1;
    } else {
      const _a = _Alpha._0;
      const _Alpha$2 = other;
      const _b = _Alpha$2._0;
      return _M0FP211dsju_2dsudo7pubgrub8lex__cmp(_a, _b);
    }
  }
}
function _M0IP211dsju_2dsudo7pubgrub8PreIdentPB4Show6output(self, logger) {
  if (self.$tag === 0) {
    const _Num = self;
    const _n = _Num._0;
    logger.method_table.method_0(logger.self, _M0MPC13int3Int18to__string_2einner(_n, 10));
    return;
  } else {
    const _Alpha = self;
    const _s = _Alpha._0;
    logger.method_table.method_0(logger.self, _s);
    return;
  }
}
function _M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(self, other) {
  return self.major === other.major && (self.minor === other.minor && (self.patch === other.patch && _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo7pubgrub8PreIdentE(self.pre, other.pre)));
}
function _M0IP211dsju_2dsudo7pubgrub6SemVerPB7Compare7compare(self, other) {
  const c1 = $compare_int(self.major, other.major);
  if (c1 !== 0) {
    return c1;
  }
  const c2 = $compare_int(self.minor, other.minor);
  if (c2 !== 0) {
    return c2;
  }
  const c3 = $compare_int(self.patch, other.patch);
  if (c3 !== 0) {
    return c3;
  }
  const lp = self.pre.len;
  const rp = other.pre.len;
  if (lp === 0 && rp === 0) {
    return 0;
  }
  if (lp === 0) {
    return 1;
  }
  if (rp === 0) {
    return -1;
  }
  const n = lp < rp ? lp : rp;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _bind = self.pre;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[i];
      const _bind$2 = other.pre;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const cp = _M0IP211dsju_2dsudo7pubgrub8PreIdentPB7Compare7compare(_tmp$2, _bind$2.buf[i]);
      if (cp !== 0) {
        return cp;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(lp, rp);
}
function _M0IP211dsju_2dsudo7pubgrub6SemVerPB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MPC13int3Int18to__string_2einner(self.major, 10));
  logger.method_table.method_3(logger.self, 46);
  logger.method_table.method_0(logger.self, _M0MPC13int3Int18to__string_2einner(self.minor, 10));
  logger.method_table.method_3(logger.self, 46);
  logger.method_table.method_0(logger.self, _M0MPC13int3Int18to__string_2einner(self.patch, 10));
  if (self.pre.len > 0) {
    logger.method_table.method_3(logger.self, 45);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self.pre.len) {
        if (i > 0) {
          logger.method_table.method_3(logger.self, 46);
        }
        const _bind = self.pre;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        logger.method_table.method_0(logger.self, _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub8PreIdentE(_bind.buf[i]));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _p = self.build;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    logger.method_table.method_3(logger.self, 43);
    logger.method_table.method_0(logger.self, self.build);
    return;
  } else {
    return;
  }
}
function _M0FP211dsju_2dsudo7pubgrub25format__incompat__summary(inc, lang) {
  if (inc.terms.len === 0) {
    let _tmp;
    if (lang === 0) {
      _tmp = "version solving failed";
    } else {
      _tmp = "版本依赖无解";
    }
    return _tmp;
  }
  if (inc.terms.len === 1) {
    const _bind = inc.terms;
    if (0 >= _bind.len) {
      $panic();
    }
    const it = _bind.buf[0];
    const _bind$2 = it.term;
    let _tmp;
    if (_bind$2.$tag === 0) {
      const _Positive = _bind$2;
      const _r = _Positive._0;
      if (lang === 0) {
        _tmp = `${it.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)} is forbidden`;
      } else {
        _tmp = `${it.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)}) 不可用`;
      }
    } else {
      const _Negative = _bind$2;
      const _r = _Negative._0;
      if (lang === 0) {
        _tmp = `${it.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)} is required`;
      } else {
        _tmp = `必须满足 ${it.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_r)})`;
      }
    }
    return _tmp;
  }
  if (inc.terms.len === 2) {
    const _bind = inc.terms;
    if (0 >= _bind.len) {
      $panic();
    }
    const a = _bind.buf[0];
    const _bind$2 = inc.terms;
    if (1 >= _bind$2.len) {
      $panic();
    }
    const b = _bind$2.buf[1];
    const _bind$3 = a.term;
    const _bind$4 = b.term;
    if (_bind$3.$tag === 0) {
      const _Positive = _bind$3;
      const _ra = _Positive._0;
      if (_bind$4.$tag === 1) {
        const _Negative = _bind$4;
        const _rb = _Negative._0;
        let _tmp;
        if (lang === 0) {
          _tmp = `${a.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)} requires ${b.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)}`;
        } else {
          _tmp = `${a.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)}) 要求 ${b.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)})`;
        }
        return _tmp;
      } else {
        const _Positive$2 = _bind$4;
        const _rb = _Positive$2._0;
        let _tmp;
        if (lang === 0) {
          _tmp = `${a.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)} is incompatible with ${b.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)}`;
        } else {
          _tmp = `${a.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)}) 与 ${b.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)}) 冲突`;
        }
        return _tmp;
      }
    } else {
      const _Negative = _bind$3;
      const _ra = _Negative._0;
      if (_bind$4.$tag === 0) {
        const _Positive = _bind$4;
        const _rb = _Positive._0;
        let _tmp;
        if (lang === 0) {
          _tmp = `${b.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)} requires ${a.pkg} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)}`;
        } else {
          _tmp = `${b.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_rb)}) 要求 ${a.pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_ra)})`;
        }
        return _tmp;
      }
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < inc.terms.len) {
      if (i > 0) {
        const _p = ", ";
        buf.val = `${buf.val}${_p}`;
      }
      const _bind = inc.terms;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[i].term;
      const _bind$2 = inc.terms;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p = _M0MP211dsju_2dsudo7pubgrub4Term17format__with__pkg(_tmp$2, _bind$2.buf[i].pkg);
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (lang === 0) {
    return `combination [${buf.val}] is incompatible`;
  } else {
    return `组合 [${buf.val}] 互斥`;
  }
}
function _M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(inc, lang) {
  const _bind = inc.kind;
  switch (_bind.$tag) {
    case 0: {
      const _NotRoot = _bind;
      const _root = _NotRoot._0;
      const _ver = _NotRoot._1;
      if (lang === 0) {
        return `root requires ${_root} == ${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_ver)}`;
      } else {
        return `根项目固定要求 ${_root} == ${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_ver)}`;
      }
    }
    case 1: {
      const _NoVersions = _bind;
      const _pkg = _NoVersions._0;
      const _range = _NoVersions._1;
      if (lang === 0) {
        return _M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(_range) ? `no versions of ${_pkg} exist in the registry` : `no versions of ${_pkg} match ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_range)}`;
      } else {
        return _M0MP211dsju_2dsudo7pubgrub6Ranges8is__fullGRP211dsju_2dsudo7pubgrub6SemVerE(_range) ? `仓库中不存在 ${_pkg} 的任何版本` : `仓库中没有匹配 ${_pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_range)}) 的可用版本`;
      }
    }
    case 2: {
      const _FromDependencyOf = _bind;
      const _pkg$2 = _FromDependencyOf._0;
      const _p_range = _FromDependencyOf._1;
      const _dep = _FromDependencyOf._2;
      const _d_range = _FromDependencyOf._3;
      if (lang === 0) {
        return `${_pkg$2} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_p_range)} depends on ${_dep} ${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_d_range)}`;
      } else {
        return `${_pkg$2} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_p_range)}) 依赖 ${_dep} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(_d_range)})`;
      }
    }
    default: {
      return _M0FP211dsju_2dsudo7pubgrub25format__incompat__summary(inc, lang);
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub11count__refs(store, id, counts) {
  let _tmp = id;
  while (true) {
    const id$2 = _tmp;
    if (id$2 < 0 || id$2 >= counts.len) {
      return undefined;
    }
    if (id$2 < 0 || id$2 >= counts.len) {
      $panic();
    }
    const _bind = counts.buf[id$2] + 1 | 0;
    if (id$2 < 0 || id$2 >= counts.len) {
      $panic();
    }
    counts.buf[id$2] = _bind;
    if (id$2 < 0 || id$2 >= counts.len) {
      $panic();
    }
    if (counts.buf[id$2] > 1) {
      return undefined;
    }
    const _bind$2 = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, id$2).kind;
    if (_bind$2.$tag === 3) {
      const _Derived = _bind$2;
      const _c1 = _Derived._0;
      const _c2 = _Derived._1;
      _M0FP211dsju_2dsudo7pubgrub11count__refs(store, _c1, counts);
      _tmp = _c2;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub12is__external(inc) {
  const _bind = inc.kind;
  if (_bind.$tag === 3) {
    return false;
  } else {
    return true;
  }
}
function _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env, id, msg) {
  const ref_counts = _env._2;
  const line_nums = _env._1;
  const lines = _env._0;
  if (id < 0 || id >= ref_counts.len) {
    $panic();
  }
  if (ref_counts.buf[id] > 1) {
    const num = lines.len + 1 | 0;
    if (id < 0 || id >= line_nums.len) {
      $panic();
    }
    line_nums.buf[id] = num;
    _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(lines, `[${_M0MPC13int3Int18to__string_2einner(num, 10)}] ${msg}`);
    return;
  } else {
    _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(lines, msg);
    return;
  }
}
function _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env, id) {
  const store = _env._3;
  const lang = _env._2;
  const line_nums = _env._1;
  const _env$2 = _env._0;
  const inc = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, id);
  const _bind = inc.kind;
  if (_bind.$tag === 3) {
    const _Derived = _bind;
    const _c1 = _Derived._0;
    const _c2 = _Derived._1;
    const i1 = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, _c1);
    const i2 = _M0MP211dsju_2dsudo7pubgrub13IncompatStore3get(store, _c2);
    const ext1 = _M0FP211dsju_2dsudo7pubgrub12is__external(i1);
    const ext2 = _M0FP211dsju_2dsudo7pubgrub12is__external(i2);
    const conclusion = _M0FP211dsju_2dsudo7pubgrub25format__incompat__summary(inc, lang);
    if (ext1 && ext2) {
      const s1 = _M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(i1, lang);
      const s2 = _M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(i2, lang);
      let msg;
      if (lang === 0) {
        msg = `Because ${s1} and ${s2}, ${conclusion}.`;
      } else {
        msg = `因为 ${s1}，且 ${s2}，所以 ${conclusion}。`;
      }
      _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env$2, id, msg);
      return;
    } else {
      if (ext1 && !ext2) {
        if (_c2 < 0 || _c2 >= line_nums.len) {
          $panic();
        }
        if (line_nums.buf[_c2] === 0) {
          _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env, _c2);
        }
        const s1 = _M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(i1, lang);
        let ref2;
        if (_c2 < 0 || _c2 >= line_nums.len) {
          $panic();
        }
        if (line_nums.buf[_c2] > 0) {
          if (_c2 < 0 || _c2 >= line_nums.len) {
            $panic();
          }
          ref2 = ` [${_M0MPC13int3Int18to__string_2einner(line_nums.buf[_c2], 10)}]`;
        } else {
          ref2 = "";
        }
        let msg;
        if (lang === 0) {
          msg = `And because ${s1}${ref2}, ${conclusion}.`;
        } else {
          msg = `又因为 ${s1}${ref2}，因此 ${conclusion}。`;
        }
        _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env$2, id, msg);
        return;
      } else {
        if (!ext1 && ext2) {
          if (_c1 < 0 || _c1 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c1] === 0) {
            _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env, _c1);
          }
          const s2 = _M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(i2, lang);
          let ref1;
          if (_c1 < 0 || _c1 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c1] > 0) {
            if (_c1 < 0 || _c1 >= line_nums.len) {
              $panic();
            }
            ref1 = ` [${_M0MPC13int3Int18to__string_2einner(line_nums.buf[_c1], 10)}]`;
          } else {
            ref1 = "";
          }
          let msg;
          if (lang === 0) {
            msg = `And because ${s2}${ref1}, ${conclusion}.`;
          } else {
            msg = `又因为 ${s2}${ref1}，因此 ${conclusion}。`;
          }
          _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env$2, id, msg);
          return;
        } else {
          if (_c1 < 0 || _c1 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c1] === 0) {
            _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env, _c1);
          }
          if (_c2 < 0 || _c2 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c2] === 0) {
            _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env, _c2);
          }
          let r1;
          if (_c1 < 0 || _c1 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c1] > 0) {
            if (_c1 < 0 || _c1 >= line_nums.len) {
              $panic();
            }
            r1 = `[${_M0MPC13int3Int18to__string_2einner(line_nums.buf[_c1], 10)}]`;
          } else {
            r1 = _M0FP211dsju_2dsudo7pubgrub25format__incompat__summary(i1, lang);
          }
          let r2;
          if (_c2 < 0 || _c2 >= line_nums.len) {
            $panic();
          }
          if (line_nums.buf[_c2] > 0) {
            if (_c2 < 0 || _c2 >= line_nums.len) {
              $panic();
            }
            r2 = `[${_M0MPC13int3Int18to__string_2einner(line_nums.buf[_c2], 10)}]`;
          } else {
            r2 = _M0FP211dsju_2dsudo7pubgrub25format__incompat__summary(i2, lang);
          }
          let msg;
          if (lang === 0) {
            msg = `Combining ${r1} and ${r2}, ${conclusion}.`;
          } else {
            msg = `综合 ${r1} 与 ${r2}，得出 ${conclusion}。`;
          }
          _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env$2, id, msg);
          return;
        }
      }
    }
  } else {
    _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN11write__lineS2318(_env$2, id, `${_M0FP211dsju_2dsudo7pubgrub22format__leaf__incompat(inc, lang)}.`);
    return;
  }
}
function _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einner(report, lang) {
  const store = report.store;
  const n = store.items.len;
  const ref_counts = _M0MPC15array5Array4makeGiE(n, 0);
  _M0FP211dsju_2dsudo7pubgrub11count__refs(store, report.root_incompat_id, ref_counts);
  const line_nums = _M0MPC15array5Array4makeGiE(n, 0);
  const lines = new _M0TPB5ArrayGsE([], 0);
  const _env = { _0: lines, _1: line_nums, _2: ref_counts };
  const _env$2 = { _0: _env, _1: line_nums, _2: lang, _3: store };
  _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einnerN7explainS2319(_env$2, report.root_incompat_id);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let header;
  if (lang === 0) {
    header = "Version solving failed:\n";
  } else {
    header = "依赖版本求解失败（冲突推导链）：\n";
  }
  buf.val = `${buf.val}${header}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < lines.len) {
      const _p = "  ";
      buf.val = `${buf.val}${_p}`;
      if (i < 0 || i >= lines.len) {
        $panic();
      }
      const _p$2 = lines.buf[i];
      buf.val = `${buf.val}${_p$2}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo7pubgrub22split__manifest__lines(text) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(text);
  let start = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 10) {
        let end;
        let _tmp$2;
        if (i > start) {
          const _bind = i - 1 | 0;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind] === 13;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          end = i - 1 | 0;
        } else {
          end = i;
        }
        const _bind = start;
        const _bind$2 = chars.len;
        const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        const _bind$4 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
        _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start < chars.len) {
    let end;
    const _bind = chars.len - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 13) {
      end = chars.len - 1 | 0;
    } else {
      end = chars.len;
    }
    const _bind$2 = start;
    const _bind$3 = chars.len;
    const _bind$4 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
    const _bind$5 = end < 0 ? 0 : end > _bind$3 ? _bind$3 : end;
    _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4)));
  }
  return out;
}
function _M0FP211dsju_2dsudo7pubgrub16split__semicolon(s) {
  return _M0FP211dsju_2dsudo7pubgrub11split__char(s, 59);
}
function _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifest(text) {
  const reg = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry3new();
  const lines = _M0FP211dsju_2dsudo7pubgrub22split__manifest__lines(text);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < lines.len) {
      _L: {
        if (i < 0 || i >= lines.len) {
          $panic();
        }
        const raw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(lines.buf[i], undefined));
        if (raw === "" || (_M0MPC16string6String11has__prefix(raw, _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifestN6recordS2387) || _M0MPC16string6String11has__prefix(raw, _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifestN6recordS2388))) {
          break _L;
        }
        const chars = _M0MPC16string6String9to__array(raw);
        let colon = -1;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < chars.len) {
            if (j < 0 || j >= chars.len) {
              $panic();
            }
            if (chars.buf[j] === 58) {
              colon = j;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let header;
        if (colon >= 0) {
          const _bind = colon;
          const _bind$2 = chars.len;
          const _bind$3 = 0 > _bind$2 ? _bind$2 : 0;
          const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
          header = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)), undefined));
        } else {
          header = raw;
        }
        let deps_str;
        if (colon >= 0) {
          const _bind = colon + 1 | 0;
          const _bind$2 = chars.len;
          const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
          deps_str = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$2)), undefined));
        } else {
          deps_str = "";
        }
        const hc = _M0MPC16string6String9to__array(header);
        let at_idx = -1;
        let _tmp$3 = 0;
        while (true) {
          const j = _tmp$3;
          if (j < hc.len) {
            if (j < 0 || j >= hc.len) {
              $panic();
            }
            if (hc.buf[j] === 64) {
              at_idx = j;
              break;
            }
            _tmp$3 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (at_idx <= 0) {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE3Err(new _M0DTPC15error5Error49dsju_2dsudo_2fpubgrub_2eSemVerError_2eSemVerError(`expected 'pkg@version' in manifest line: ${raw}`));
        }
        const _bind = at_idx;
        const _bind$2 = hc.len;
        const _bind$3 = 0 > _bind$2 ? _bind$2 : 0;
        const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        const pkg = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(hc.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)), undefined));
        const _bind$5 = at_idx + 1 | 0;
        const _bind$6 = hc.len;
        const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
        const ver_str = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(hc.buf, _bind$7, _bind$6)), undefined));
        const deps = new _M0TPB5ArrayGUssEE([], 0);
        const _p = "";
        if (!(deps_str === _p)) {
          const entries = _M0FP211dsju_2dsudo7pubgrub16split__semicolon(deps_str);
          let _tmp$4 = 0;
          while (true) {
            const e = _tmp$4;
            if (e < entries.len) {
              _L$2: {
                if (e < 0 || e >= entries.len) {
                  $panic();
                }
                const item = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(entries.buf[e], undefined));
                if (item === "") {
                  break _L$2;
                }
                const ic = _M0MPC16string6String9to__array(item);
                let sp = -1;
                let _tmp$5 = 0;
                while (true) {
                  const k = _tmp$5;
                  if (k < ic.len) {
                    let _tmp$6;
                    if (k < 0 || k >= ic.len) {
                      $panic();
                    }
                    if (ic.buf[k] === 32) {
                      _tmp$6 = true;
                    } else {
                      if (k < 0 || k >= ic.len) {
                        $panic();
                      }
                      _tmp$6 = ic.buf[k] === 9;
                    }
                    if (_tmp$6) {
                      sp = k;
                      break;
                    }
                    _tmp$5 = k + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                if (sp <= 0) {
                  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(deps, { _0: item, _1: "*" });
                } else {
                  const _bind$8 = sp;
                  const _bind$9 = ic.len;
                  const _bind$10 = 0 > _bind$9 ? _bind$9 : 0;
                  const _bind$11 = _bind$8 < 0 ? 0 : _bind$8 > _bind$9 ? _bind$9 : _bind$8;
                  const dep_name = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(ic.buf, _bind$10, _bind$11 > _bind$10 ? _bind$11 : _bind$10)), undefined));
                  const _bind$12 = sp + 1 | 0;
                  const _bind$13 = ic.len;
                  const _bind$14 = _bind$12 < 0 ? 0 : _bind$12 > _bind$13 ? _bind$13 : _bind$12;
                  const dep_req = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(ic.buf, _bind$14, _bind$13)), undefined));
                  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(deps, { _0: dep_name, _1: dep_req });
                }
                break _L$2;
              }
              _tmp$4 = e + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        const _bind$8 = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry12add__version(reg, pkg, ver_str, deps);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo7pubgrub14MemoryRegistryRP211dsju_2dsudo7pubgrub11SemVerErrorE2Ok(reg);
}
function _M0FP211dsju_2dsudo7pubgrub16format__lockfile(registry, solution) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Generated by pubgrub.mbt (MoonBit CDCL Version Solver)\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "version = 1\n\n";
  buf.val = `${buf.val}${_p$2}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < solution.len) {
      if (i < 0 || i >= solution.len) {
        $panic();
      }
      const _bind = solution.buf[i];
      const _pkg = _bind._0;
      const _ver = _bind._1;
      const _p$3 = "[[package]]\n";
      buf.val = `${buf.val}${_p$3}`;
      const _p$4 = `name = \"${_pkg}\"\n`;
      buf.val = `${buf.val}${_p$4}`;
      const _p$5 = `version = \"${_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_ver)}\"\n`;
      buf.val = `${buf.val}${_p$5}`;
      const entries = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry13get__versions(registry, _pkg);
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < entries.len) {
          let _tmp$3;
          if (j < 0 || j >= entries.len) {
            $panic();
          }
          if (_M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(entries.buf[j].version, _ver)) {
            if (j < 0 || j >= entries.len) {
              $panic();
            }
            _tmp$3 = entries.buf[j].deps.len > 0;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            const _p$6 = "dependencies = [\n";
            buf.val = `${buf.val}${_p$6}`;
            let _tmp$4 = 0;
            while (true) {
              const d = _tmp$4;
              if (j < 0 || j >= entries.len) {
                $panic();
              }
              if (d < entries.buf[j].deps.len) {
                if (j < 0 || j >= entries.len) {
                  $panic();
                }
                const _bind$2 = entries.buf[j].deps;
                if (d < 0 || d >= _bind$2.len) {
                  $panic();
                }
                const dep = _bind$2.buf[d];
                const _p$7 = `  \"${dep.dep_pkg} (${_M0FP211dsju_2dsudo7pubgrub22format__semver__ranges(dep.range)})\",\n`;
                buf.val = `${buf.val}${_p$7}`;
                _tmp$4 = d + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$7 = "]\n";
            buf.val = `${buf.val}${_p$7}`;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo7pubgrub19find__solution__ver(solution, pkg) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < solution.len) {
      if (i < 0 || i >= solution.len) {
        $panic();
      }
      if (solution.buf[i]._0 === pkg) {
        if (i < 0 || i >= solution.len) {
          $panic();
        }
        return solution.buf[i]._1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP211dsju_2dsudo7pubgrub19get__resolved__deps(registry, solution, pkg) {
  const _bind = _M0FP211dsju_2dsudo7pubgrub19find__solution__ver(solution, pkg);
  if (_bind === undefined) {
    return new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub13DepConstraintE([], 0);
  } else {
    const _Some = _bind;
    const _ver = _Some;
    const entries = _M0MP211dsju_2dsudo7pubgrub14MemoryRegistry13get__versions(registry, pkg);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < entries.len) {
        if (i < 0 || i >= entries.len) {
          $panic();
        }
        if (_M0IP211dsju_2dsudo7pubgrub6SemVerPB2Eq5equal(entries.buf[i].version, _ver)) {
          if (i < 0 || i >= entries.len) {
            $panic();
          }
          return entries.buf[i].deps;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TPB5ArrayGRP211dsju_2dsudo7pubgrub13DepConstraintE([], 0);
  }
}
function _M0FP211dsju_2dsudo7pubgrub17format__dep__treeN4walkS2469(_env, pkg, prefix, is_last, is_root, stack) {
  const registry = _env._2;
  const solution = _env._1;
  const buf = _env._0;
  const _bind = _M0FP211dsju_2dsudo7pubgrub19find__solution__ver(solution, pkg);
  let ver_str;
  if (_bind === undefined) {
    ver_str = "?";
  } else {
    const _Some = _bind;
    const _v = _Some;
    ver_str = _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_v);
  }
  const cyclic = _M0MPC15array5Array8containsGsE(stack, pkg);
  if (is_root) {
    const _p = `${pkg} v${ver_str}\n`;
    buf.val = `${buf.val}${_p}`;
  } else {
    const branch = is_last ? "└── " : "├── ";
    const suffix = cyclic ? " (*)" : "";
    const _p = `${prefix}${branch}${pkg} v${ver_str}${suffix}\n`;
    buf.val = `${buf.val}${_p}`;
  }
  if (cyclic) {
    return undefined;
  }
  const deps = _M0FP211dsju_2dsudo7pubgrub19get__resolved__deps(registry, solution, pkg);
  const next_stack = _M0MPC15array5Array4copyGsE(stack);
  _M0MPC15array5Array4pushGRP211dsju_2dsudo7pubgrub10AssignmentE(next_stack, pkg);
  const child_prefix = is_root ? "" : is_last ? `${prefix}    ` : `${prefix}│   `;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < deps.len) {
      if (i < 0 || i >= deps.len) {
        $panic();
      }
      _M0FP211dsju_2dsudo7pubgrub17format__dep__treeN4walkS2469(_env, deps.buf[i].dep_pkg, child_prefix, i === (deps.len - 1 | 0), false, next_stack);
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP211dsju_2dsudo7pubgrub17format__dep__tree(registry, solution, root_pkg) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _env = { _0: buf, _1: solution, _2: registry };
  _M0FP211dsju_2dsudo7pubgrub17format__dep__treeN4walkS2469(_env, root_pkg, "", true, true, new _M0TPB5ArrayGsE([], 0));
  return buf.val;
}
function _M0FP211dsju_2dsudo7pubgrub9json__esc(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP211dsju_2dsudo7pubgrub23solve__result__to__json(registry, root_pkg, result) {
  if (result.$tag === 0) {
    const _Solved = result;
    const _sol = _Solved._0;
    const _stats = _Solved._1;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"status\":\"solved\",\"packages\":[";
    buf.val = `${buf.val}${_p}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _sol.len) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
        }
        if (i < 0 || i >= _sol.len) {
          $panic();
        }
        const _tmp$2 = _M0FP211dsju_2dsudo7pubgrub9json__esc(_sol.buf[i]._0);
        if (i < 0 || i >= _sol.len) {
          $panic();
        }
        const _p$2 = `{\"name\":${_tmp$2},\"version\":${_M0FP211dsju_2dsudo7pubgrub9json__esc(_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub6SemVerE(_sol.buf[i]._1))}}`;
        buf.val = `${buf.val}${_p$2}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "],\"stats\":{\"decisions\":";
    buf.val = `${buf.val}${_p$2}`;
    const _p$3 = _M0MPC13int3Int18to__string_2einner(_stats.decisions, 10);
    buf.val = `${buf.val}${_p$3}`;
    const _p$4 = ",\"conflicts\":";
    buf.val = `${buf.val}${_p$4}`;
    const _p$5 = _M0MPC13int3Int18to__string_2einner(_stats.conflicts, 10);
    buf.val = `${buf.val}${_p$5}`;
    const _p$6 = ",\"backjumps\":";
    buf.val = `${buf.val}${_p$6}`;
    const _p$7 = _M0MPC13int3Int18to__string_2einner(_stats.backjumps, 10);
    buf.val = `${buf.val}${_p$7}`;
    const _p$8 = ",\"learnedClauses\":";
    buf.val = `${buf.val}${_p$8}`;
    const _p$9 = _M0MPC13int3Int18to__string_2einner(_stats.learned_clauses, 10);
    buf.val = `${buf.val}${_p$9}`;
    const _p$10 = "},\"tree\":";
    buf.val = `${buf.val}${_p$10}`;
    const _p$11 = _M0FP211dsju_2dsudo7pubgrub9json__esc(_M0FP211dsju_2dsudo7pubgrub17format__dep__tree(registry, _sol, root_pkg));
    buf.val = `${buf.val}${_p$11}`;
    const _p$12 = ",\"lockfile\":";
    buf.val = `${buf.val}${_p$12}`;
    const _p$13 = _M0FP211dsju_2dsudo7pubgrub9json__esc(_M0FP211dsju_2dsudo7pubgrub16format__lockfile(registry, _sol));
    buf.val = `${buf.val}${_p$13}`;
    const _p$14 = "}";
    buf.val = `${buf.val}${_p$14}`;
    return buf.val;
  } else {
    const _NoSolution = result;
    const _report = _NoSolution._0;
    const en = _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einner(_report, 0);
    const zh = _M0FP211dsju_2dsudo7pubgrub32format__conflict__report_2einner(_report, 1);
    return `{\"status\":\"conflict\",\"stats\":{\"decisions\":${_M0MPC13int3Int18to__string_2einner(_report.stats.decisions, 10)},\"conflicts\":${_M0MPC13int3Int18to__string_2einner(_report.stats.conflicts, 10)},\"backjumps\":${_M0MPC13int3Int18to__string_2einner(_report.stats.backjumps, 10)},\"learnedClauses\":${_M0MPC13int3Int18to__string_2einner(_report.stats.learned_clauses, 10)}},\"reportEn\":${_M0FP211dsju_2dsudo7pubgrub9json__esc(en)},\"reportZh\":${_M0FP211dsju_2dsudo7pubgrub9json__esc(zh)}}`;
  }
}
function _M0FP311dsju_2dsudo7pubgrub8web__api9esc__json(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP311dsju_2dsudo7pubgrub8web__api21solve__manifest__json(manifest_text, root_pkg, root_ver, strategy_name) {
  let _try_err;
  _L: {
    const _bind = _M0FP211dsju_2dsudo7pubgrub25parse__registry__manifest(manifest_text);
    let reg;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      reg = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0MP211dsju_2dsudo7pubgrub6SemVer5parse(root_ver);
    let rv;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      rv = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const strat = strategy_name === "minimal" ? 1 : 0;
    const result = _M0FP211dsju_2dsudo7pubgrub13solve_2einner(reg, root_pkg, rv, strat);
    return _M0FP211dsju_2dsudo7pubgrub23solve__result__to__json(reg, root_pkg, result);
  }
  return `{\"status\":\"error\",\"error\":${_M0FP311dsju_2dsudo7pubgrub8web__api9esc__json(_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo7pubgrub11SemVerErrorE(_try_err))}}`;
}
export { _M0FP311dsju_2dsudo7pubgrub8web__api21solve__manifest__json as solve_manifest_json }
