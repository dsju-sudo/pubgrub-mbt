# `pubgrub.mbt` — Pure-MoonBit PubGrub CDCL Version Solver & Conflict Explainer

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**`pubgrub.mbt`** is a zero-dependency, pure-MoonBit implementation of Natalie Weizenbaum's **PubGrub** Conflict-Driven Clause Learning (CDCL) dependency resolution algorithm, complete with a **SemVer 2.0.0** engine, generic Boolean **Interval-Set Algebra (`Ranges[V]`)**, **bilingual (English & Chinese) human-readable conflict derivation tree reporter**, ASCII dependency tree visualizer, TOML lockfile generator & diff engine, and a compiled JS/Wasm browser playground.

## Features

| Module | File | Highlights |
|---|---|---|
| **SemVer 2.0 Engine** | `semver.mbt` | Strict SemVer 2.0 §10/§11 precedence (numeric vs alphanumeric pre-release, ignored build metadata) |
| **Interval-Set Algebra** | `ranges.mbt` | Generic `Ranges[V]` complete Boolean algebra (`union`, `intersection`, `complement`, `difference`, coalescing) + Cargo/npm range parser (`^`, `~`, `>=`, `<`, `!=`, `*`, `||`) |
| **Term & CDCL Clauses** | `term.mbt`, `incompatibility.mbt` | 8-case airtight `SetRelation` algebra & CDCL incompatibility resolution with derivation DAG tracking |
| **Partial Solution Trail** | `partial_solution.mbt` | Decision/Derivation trail, satisfier lookup, and non-chronological backjumping |
| **PubGrub CDCL Solver** | `solver.mbt` | Unit propagation, MRV package prioritization, `Highest` & `Minimal` (MVS) resolution strategies, cyclic dependency support |
| **Conflict Tree Reporter** | `reporter.mbt` | Walks CDCL `Derived(c1, c2)` DAG to generate concise **English & Chinese** root-cause conflict explanations |
| **Manifest & Lockfile** | `manifest.mbt` | Declarative registry DSL parser, deterministic TOML lockfile serializer, and upgrade diff analyzer |
| **Graph Analytics** | `graph_analysis.mbt` | `cargo tree`-style ASCII dependency tree (`(*)` cycle markers), `why_installed`, cycle detection, JSON API |
| **Oracle Verification** | `solver_test.mbt` | **120 randomized dependency graphs** cross-checked 100% against an independent brute-force backtracking oracle (provable soundness & completeness) |
| **Browser Playground** | `web_api/`, `docs/` | Compiled MoonBit JS ES Module (`moon build --target js --release`) powering a zero-backend interactive solver |

## Quick Start

```bash
# Run full test suite (including 120-graph brute-force oracle verification)
moon test

# Run CLI showcase
moon run cmd/main

# Build browser playground JS bundle
moon build --target js --release
```

## Reference & Attribution

Implements the [PubGrub Version Solving Algorithm](https://github.com/dart-lang/pub/blob/master/doc/solver.md) (Natalie Weizenbaum, BSD-3-Clause) and classic conflict test scenarios inspired by [`pubgrub-rs`](https://github.com/pubgrub-rs/pubgrub) (MPL-2.0), written cleanly from scratch in MoonBit under Apache-2.0.
