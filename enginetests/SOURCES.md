# Where the enginetests suite comes from

Regression tests of twelve engine projects, converted to test262's format.
`suite-src/enginetests/` holds the result; the license of each file is on its
`info:` line, and the texts are in `licenses/`.

| directory | tests | license | revision | taken from |
|---|---|---|---|---|
| v8 | 2,815 | BSD-3-Clause | 1abfef6957fa | [V8](https://chromium.googlesource.com/v8/v8) `test/mjsunit`, without tests of V8 internals |
| spidermonkey | 2,585 | MPL-2.0 | mozjs 45.0.2 | `js/src/tests`: `js1_*`, `ecma_*` |
| spidermonkey-jit | 2,037 | MPL-2.0; one GPL-2.0-or-later | mozjs 45.0.2 | `js/src/jit-test`, without the directories about JIT internals |
| jillclimb | 2,188 | Apache-2.0 | 0ebfe1cd020e | [jillclimb](https://github.com/openai/jillclimb) `tests/suites`: scripts beside its Rust tests |
| jerryscript | 1,030 | Apache-2.0 | b7069350c2e5 | [JerryScript](https://github.com/jerryscript-project/jerryscript) `tests/jerry` |
| lumen | 1,008 | MIT | e77da3afbfa2 | [Lumen](https://github.com/lucid-softworks/lumen): scripts inside its Rust tests |
| duktape | 901 | MIT | 3afa016bbe6e | [Duktape](https://github.com/svaarala/duktape) `tests/ecmascript` |
| goquickjs | 843 | MIT | 68e0be234b68 | [go-quickjs](https://github.com/go-quickjs/go-quickjs): scripts inside its `*_test.go` |
| graaljs | 251 | UPL-1.0 | 0d3eadf1 (graal-25.6.5.1) | [GraalJS](https://github.com/oracle/graaljs) `graal-js/src/com.oracle.truffle.js.test/js` |
| rhino | 172 | MPL-2.0 | d83cecf89ed3 | [Rhino](https://github.com/mozilla/rhino) `tests/testsrc/jstests` |
| quickjs | 115 | MIT | 39a6f2e4de51 | [QuickJS-NG](https://github.com/quickjs-ng/quickjs) `tests` |
| nova | 6 | MPL-2.0 | 726b174175ab | [Nova](https://github.com/trynova/nova) `nova_vm/tests/sources` |
| v7 | 1 | GPL-2.0-only | 2ca7db690493 | [V7](https://github.com/cesanta/v7) `tests/large_ast.js` |

gen_report.py leaves out some of these once results are in: tests that no engine
outside their own project passes.

Tests of go-quickjs and Lumen were recorded while those projects' own tests ran
(`scripts/harvest_embedded.sh`), one file per Go or Rust test function. A
recorded case is kept only if two engines outside its project get the same value
(four for locale-dependent text). jillclimb's Rust tests load their scripts from
files, so `scripts/harvest_jillclimb.js` runs those in jillclimb and records the
value; the same rule then applies. Scripts that only make sense together with
their Rust code are left out. The recordings are in `corpus/recordings/`.

Looked at and not used: Nashorn (needs its Java harness), Hermes (compiler
inputs), Boa, Goja, MuJS, Kiesel, LLRT and beastjs (no JavaScript test files
with a pass or fail).
