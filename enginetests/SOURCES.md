# Where the enginetests suite comes from

Regression tests of 26 engine projects, converted to test262's format.
`suite-src/enginetests/` holds the result; the license of each file is on its
`info:` line, and the texts are in `licenses/`.

| directory | tests | license | revision | taken from |
|---|---|---|---|---|
| v8 | 2,815 | BSD-3-Clause | 1abfef6957fa | [V8](https://chromium.googlesource.com/v8/v8) `test/mjsunit`, without tests of V8 internals |
| spidermonkey | 2,585 | MPL-2.0 | mozjs 45.0.2 | `js/src/tests`: `js1_*`, `ecma_*` |
| jillclimb | 2,188 | Apache-2.0 | 0ebfe1cd020e | [jillclimb](https://github.com/openai/jillclimb) `tests/suites`: scripts beside its Rust tests |
| spidermonkey-jit | 2,036 | MPL-2.0; one GPL-2.0-or-later | mozjs 45.0.2 | `js/src/jit-test`, without the directories about JIT internals |
| chakracore | 1,414 | MIT | 97e68c917420 | [ChakraCore](https://github.com/chakra-core/ChakraCore) `test`, without tests of the JIT and debugger |
| kodjodevf | 1,254 | MIT | be7d1c1fc129 | [js_interpreter](https://github.com/kodjodevf/js_interpreter): scripts inside its Dart tests |
| libjs | 1,179 | BSD-2-Clause | a4760338c8fe | [Ladybird](https://github.com/LadybirdBrowser/ladybird) `Tests/LibJS/Runtime`, without tests of engine internals |
| jint | 1,056 | BSD-2-Clause | ffa785107e83 | [Jint](https://github.com/sebastienros/jint): scripts inside its C# tests |
| jerryscript | 1,030 | Apache-2.0 | b7069350c2e5 | [JerryScript](https://github.com/jerryscript-project/jerryscript) `tests/jerry` |
| lumen | 1,008 | MIT | e77da3afbfa2 | [Lumen](https://github.com/lucid-softworks/lumen): scripts inside its Rust tests |
| duktape | 901 | MIT | 3afa016bbe6e | [Duktape](https://github.com/svaarala/duktape) `tests/ecmascript` |
| goquickjs | 843 | MIT | 68e0be234b68 | [go-quickjs](https://github.com/go-quickjs/go-quickjs): scripts inside its `*_test.go` |
| ssrlive | 485 | MIT | 2ed3c77394d5 | [ssrlive/javascript](https://github.com/ssrlive/javascript): scripts inside its Rust tests |
| njs-unit | 410 | BSD-2-Clause | 5dd73bb5edb4 | the same: scripts inside its C unit test |
| echojs | 405 | MIT | dcc35ebb8fab | [EchoJS](https://github.com/toshok/echojs) `test`, output compared with the expected output beside it |
| graaljs | 251 | UPL-1.0 | 0d3eadf1 (graal-25.6.5.1) | [GraalJS](https://github.com/oracle/graaljs) `graal-js/src/com.oracle.truffle.js.test/js` |
| yantra | 239 | Apache-2.0 | 466ab2d2e087 | [YantraJS](https://github.com/yantrajs/yantra) `YantraJS.Core.Tests/Generator/Files` |
| brimstone | 222 | MIT | 3688945d79de | [Brimstone](https://github.com/Hans-Halverson/brimstone) `tests/integration` |
| otto | 197 | MIT | 1c0d1baa6fc2 | [otto](https://github.com/robertkrimen/otto): scripts inside its `*_test.go` |
| lebjs | 193 | Apache-2.0 | d56801a66d58 | [LebJS](https://github.com/LebsterFace/LebJS) `tests` |
| rhino | 172 | MPL-2.0 | d83cecf89ed3 | [Rhino](https://github.com/mozilla/rhino) `tests/testsrc/jstests` |
| quickjs | 115 | MIT | 39a6f2e4de51 | [QuickJS-NG](https://github.com/quickjs-ng/quickjs) `tests` |
| njs | 70 | BSD-2-Clause | 5dd73bb5edb4 | [njs](https://github.com/nginx/njs) `test/js` |
| ant | 57 | MIT | 7218add43981 | [Ant](https://github.com/theMackabu/ant) `examples/spec` |
| sandboxjs | 44 | MIT | 11790c482ab5 | [SandboxJS](https://github.com/nyariv/SandboxJS): scripts inside its TypeScript tests; the engine itself is not measured |
| primjs | 27 | Apache-2.0 | f95a5776620c | [PrimJS](https://github.com/lynx-family/primjs) `testing/quickjs/compiler/unit_test` |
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

Those of ant, Brimstone, ChakraCore, EchoJS, LebJS, LibJS, njs, PrimJS and YantraJS
are files (`scripts/harvest_zoo.py`). Those of njs-unit, Jint, js_interpreter, otto,
SandboxJS and ssrlive/javascript are strings in the code of their tests, read without
running it (`scripts/harvest_strings.py`); what the project expects then has to be what
two engines of other projects give, as above.

Looked at and not used: Nashorn (needs its Java harness), Hermes (compiler
inputs), Boa, Goja, MuJS, Kiesel, LLRT and beastjs (no JavaScript test files
with a pass or fail).
