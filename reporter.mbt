///|
/// PubGrub Human-Readable Conflict Derivation Tree Reporter (English & Chinese).
/// Walks the CDCL `Derived(cause1, cause2)` DAG from the root failure back to
/// leaf dependencies and missing versions, collapsing linear chains and
/// numbering shared sub-derivations for crystal-clear diagnostics.

///|
#derive(Eq, Debug)
pub(all) enum ReportLang {
  English
  Chinese
}

///|
fn format_leaf_incompat(inc : Incompatibility, lang : ReportLang) -> String {
  match inc.kind {
    NotRoot(root, ver) =>
      match lang {
        English => "root requires " + root + " == " + Show::to_string(ver)
        Chinese =>
          "根项目固定要求 " + root + " == " + Show::to_string(ver)
      }
    NoVersions(pkg, range) =>
      match lang {
        English =>
          if range.is_full() {
            "no versions of " + pkg + " exist in the registry"
          } else {
            "no versions of " + pkg + " match " + format_semver_ranges(range)
          }
        Chinese =>
          if range.is_full() {
            "仓库中不存在 " + pkg + " 的任何版本"
          } else {
            "仓库中没有匹配 " +
            pkg +
            " (" +
            format_semver_ranges(range) +
            ") 的可用版本"
          }
      }
    FromDependencyOf(pkg, p_range, dep, d_range) =>
      match lang {
        English =>
          pkg +
          " " +
          format_semver_ranges(p_range) +
          " depends on " +
          dep +
          " " +
          format_semver_ranges(d_range)
        Chinese =>
          pkg +
          " (" +
          format_semver_ranges(p_range) +
          ") 依赖 " +
          dep +
          " (" +
          format_semver_ranges(d_range) +
          ")"
      }
    Derived(_, _) => format_incompat_summary(inc, lang)
  }
}

///|
fn format_incompat_summary(inc : Incompatibility, lang : ReportLang) -> String {
  if inc.terms.length() == 0 {
    return match lang {
      English => "version solving failed"
      Chinese => "版本依赖无解"
    }
  }
  if inc.terms.length() == 1 {
    let it = inc.terms[0]
    return match (it.term, lang) {
      (Positive(r), English) =>
        it.pkg + " " + format_semver_ranges(r) + " is forbidden"
      (Negative(r), English) =>
        it.pkg + " " + format_semver_ranges(r) + " is required"
      (Positive(r), Chinese) =>
        it.pkg + " (" + format_semver_ranges(r) + ") 不可用"
      (Negative(r), Chinese) =>
        "必须满足 " + it.pkg + " (" + format_semver_ranges(r) + ")"
    }
  }
  if inc.terms.length() == 2 {
    let a = inc.terms[0]
    let b = inc.terms[1]
    match (a.term, b.term) {
      (Positive(ra), Negative(rb)) =>
        return match lang {
          English =>
            a.pkg +
            " " +
            format_semver_ranges(ra) +
            " requires " +
            b.pkg +
            " " +
            format_semver_ranges(rb)
          Chinese =>
            a.pkg +
            " (" +
            format_semver_ranges(ra) +
            ") 要求 " +
            b.pkg +
            " (" +
            format_semver_ranges(rb) +
            ")"
        }
      (Negative(ra), Positive(rb)) =>
        return match lang {
          English =>
            b.pkg +
            " " +
            format_semver_ranges(rb) +
            " requires " +
            a.pkg +
            " " +
            format_semver_ranges(ra)
          Chinese =>
            b.pkg +
            " (" +
            format_semver_ranges(rb) +
            ") 要求 " +
            a.pkg +
            " (" +
            format_semver_ranges(ra) +
            ")"
        }
      (Positive(ra), Positive(rb)) =>
        return match lang {
          English =>
            a.pkg +
            " " +
            format_semver_ranges(ra) +
            " is incompatible with " +
            b.pkg +
            " " +
            format_semver_ranges(rb)
          Chinese =>
            a.pkg +
            " (" +
            format_semver_ranges(ra) +
            ") 与 " +
            b.pkg +
            " (" +
            format_semver_ranges(rb) +
            ") 冲突"
        }
      _ => ()
    }
  }
  let buf = StringBuilder()
  for i = 0; i < inc.terms.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(", ")
    }
    buf.write_string(inc.terms[i].term.format_with_pkg(inc.terms[i].pkg))
  }
  match lang {
    English => "combination [" + buf.to_string() + "] is incompatible"
    Chinese => "组合 [" + buf.to_string() + "] 互斥"
  }
}

///|
fn count_refs(store : IncompatStore, id : Int32, counts : Array[Int32]) -> Unit {
  if id < 0 || id >= counts.length() {
    return
  }
  counts[id] = counts[id] + 1
  if counts[id] > 1 {
    return
  }
  match store.get(id).kind {
    Derived(c1, c2) => {
      count_refs(store, c1, counts)
      count_refs(store, c2, counts)
    }
    _ => ()
  }
}

///|
fn is_external(inc : Incompatibility) -> Bool {
  match inc.kind {
    Derived(_, _) => false
    _ => true
  }
}

///|
/// Render a complete human-readable PubGrub derivation explanation for a `ConflictReport`.
pub fn format_conflict_report(
  report : ConflictReport,
  lang~ : ReportLang = English,
) -> String {
  let store = report.store
  let n = store.len()
  let ref_counts = Array::make(n, 0)
  count_refs(store, report.root_incompat_id, ref_counts)

  let line_nums = Array::make(n, 0)
  let lines : Array[String] = []

  fn write_line(id : Int32, msg : String) -> Unit {
    if ref_counts[id] > 1 {
      let num = lines.length() + 1
      line_nums[id] = num
      lines.push("[" + num.to_string() + "] " + msg)
    } else {
      lines.push(msg)
    }
  }

  fn explain(id : Int32) -> Unit {
    let inc = store.get(id)
    match inc.kind {
      Derived(c1, c2) => {
        let i1 = store.get(c1)
        let i2 = store.get(c2)
        let ext1 = is_external(i1)
        let ext2 = is_external(i2)
        let conclusion = format_incompat_summary(inc, lang)

        if ext1 && ext2 {
          let s1 = format_leaf_incompat(i1, lang)
          let s2 = format_leaf_incompat(i2, lang)
          let msg = match lang {
            English => "Because " + s1 + " and " + s2 + ", " + conclusion + "."
            Chinese =>
              "因为 " +
              s1 +
              "，且 " +
              s2 +
              "，所以 " +
              conclusion +
              "。"
          }
          write_line(id, msg)
        } else if ext1 && !ext2 {
          if line_nums[c2] == 0 {
            explain(c2)
          }
          let s1 = format_leaf_incompat(i1, lang)
          let ref2 = if line_nums[c2] > 0 {
            " [" + line_nums[c2].to_string() + "]"
          } else {
            ""
          }
          let msg = match lang {
            English => "And because " + s1 + ref2 + ", " + conclusion + "."
            Chinese =>
              "又因为 " + s1 + ref2 + "，因此 " + conclusion + "。"
          }
          write_line(id, msg)
        } else if !ext1 && ext2 {
          if line_nums[c1] == 0 {
            explain(c1)
          }
          let s2 = format_leaf_incompat(i2, lang)
          let ref1 = if line_nums[c1] > 0 {
            " [" + line_nums[c1].to_string() + "]"
          } else {
            ""
          }
          let msg = match lang {
            English => "And because " + s2 + ref1 + ", " + conclusion + "."
            Chinese =>
              "又因为 " + s2 + ref1 + "，因此 " + conclusion + "。"
          }
          write_line(id, msg)
        } else {
          if line_nums[c1] == 0 {
            explain(c1)
          }
          if line_nums[c2] == 0 {
            explain(c2)
          }
          let r1 = if line_nums[c1] > 0 {
            "[" + line_nums[c1].to_string() + "]"
          } else {
            format_incompat_summary(i1, lang)
          }
          let r2 = if line_nums[c2] > 0 {
            "[" + line_nums[c2].to_string() + "]"
          } else {
            format_incompat_summary(i2, lang)
          }
          let msg = match lang {
            English =>
              "Combining " + r1 + " and " + r2 + ", " + conclusion + "."
            Chinese =>
              "综合 " + r1 + " 与 " + r2 + "，得出 " + conclusion + "。"
          }
          write_line(id, msg)
        }
      }
      _ => write_line(id, format_leaf_incompat(inc, lang) + ".")
    }
  }

  explain(report.root_incompat_id)
  let buf = StringBuilder()
  let header = match lang {
    English => "Version solving failed:\n"
    Chinese => "依赖版本求解失败（冲突推导链）：\n"
  }
  buf.write_string(header)
  for i = 0; i < lines.length(); i = i + 1 {
    buf.write_string("  ")
    buf.write_string(lines[i])
    buf.write_char('\n')
  }
  buf.to_string()
}
