# Third-party material

The [MIT license](LICENSE) covers what was written for ComplyECMA. **The tests
were not**: each one keeps the license of the project it comes from. Their
texts are in [enginetests/licenses/](enginetests/licenses/), and every file in
`suite-src/enginetests/tests/` names its source, license and revision on the
`info:` line at its top. A copyright notice inside a file takes precedence.

| Where | From | License |
|---|---|---|
| `suite-src/enginetests/tests/v8` and `harness/v8-*` | V8, test/mjsunit | BSD-3-Clause |
| `…/spidermonkey`, `…/spidermonkey-jit`, `harness/sm-*` | Mozilla mozjs 45.0.2 | MPL-2.0 |
| `…/spidermonkey-jit/v8-v5/check-deltablue.js` | V8 benchmark, by way of Mozilla | GPL-2.0-or-later |
| `…/jerryscript` | JerryScript | Apache-2.0 |
| `…/lumen`, `corpus/recordings/lumen*` | Lumen | MIT |
| `…/jillclimb`, `corpus/recordings/jillclimb*` | jillclimb, Copyright 2026 OpenAI | Apache-2.0 |
| `…/goquickjs`, `corpus/recordings/goquickjs*` | go-quickjs | MIT |
| `…/duktape` and `harness/duktape-util-*` | Duktape | MIT |
| `…/graaljs` and `harness/graaljs-*` | GraalJS | UPL-1.0 |
| `…/rhino` | Rhino | MPL-2.0 |
| `…/quickjs` | QuickJS-NG | MIT |
| `…/nova` | Nova | MPL-2.0 |
| `…/v7/large_ast.js` | Cesanta V7 | GPL-2.0-only |
| `…/ant` | Ant | MIT |
| `…/brimstone` | Brimstone | MIT |
| `…/chakracore` | ChakraCore | MIT |
| `…/echojs` | EchoJS | MIT |
| `…/jint` | Jint | BSD-2-Clause |
| `…/kodjodevf` | js_interpreter, by kodjodevf | MIT |
| `…/lebjs` | LebJS | Apache-2.0 |
| `…/libjs` | LibJS, of Ladybird | BSD-2-Clause |
| `…/njs`, `…/njs-unit` | njs | BSD-2-Clause |
| `…/otto` | otto | MIT |
| `…/primjs` | PrimJS, of Lynx | Apache-2.0 |
| `…/sandboxjs` | SandboxJS | MIT |
| `…/ssrlive` | ssrlive/javascript | MIT |
| `…/yantra` | YantraJS | Apache-2.0 |
| `suite-src/scripts`, `corpus/scripts-harness` | Ekuma, testdata/scripts | 0BSD |

**Changes.** The tests are modified copies: `scripts/curate_enginetests.py` puts
a header in front, a closing call at the end, and rewrites imports that point
outside the suite. Tests of go-quickjs and Lumen were strings inside Go and Rust
code, those of jillclimb scripts beside its Rust tests; `scripts/harvest_embedded.js`
made files of them that check the script's value.

**Portions of our own files.** `corpus/harness/mjsunit.js` follows V8's file of
that name (BSD-3-Clause), `quickjs.js` QuickJS-NG's `assert.js` (MIT),
`graaljs.js` GraalJS's `assert.js` (UPL-1.0), `sm-*.js` Mozilla's shell helpers
(MPL-2.0), `tools/goquickjs-run/` go-quickjs's test262 runner (MIT), and
`tools/zoo/` recipes and shells of
[javascript-zoo](https://github.com/ivankra/javascript-zoo) (MIT, Ivan Krasilnikov) that we changed, and
`tools/jillclimb-run/main.rs` jillclimb's conformance embedder (Apache-2.0,
Copyright 2026 OpenAI). The
wordmark's outlines are traced from Adwaita Sans (OFL-1.1), and the site's font
(`scripts/site/font.woff2`) is a subset of it; its license is in `scripts/site/font-OFL.txt`.

**Not in this repository.** test262 (BSD-3-Clause, Ecma International),
test262-harness (BSD-3-Clause), eshost (MIT) and the engines are downloaded by
the scripts.
