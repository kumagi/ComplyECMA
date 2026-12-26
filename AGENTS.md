# ComplyECMA agent notes

If `AGENTS.local.md` exists, read it too: it describes this installation's machines
(names, limits, deployment). It is ignored by git. **Keep host names, addresses and
other details of the machines there and in `scripts/hosts.local.sh`, not in tracked files.**

README.md explains the pipeline and how to measure; this file is what the code does not say.

## Where things run

- Scripts you start by hand source `scripts/env.sh`: everything runs on this machine
  unless `scripts/hosts.local.sh` names others (`BUILD_HOST`, `RUN_HOST`, `SUITE_HOST`,
  `MEASURE_HOSTS`). `on_host` / `at_host` hide the difference between ssh and local.
- `$JSE` (default `~/develop/jsengines`, always that on remote hosts) holds engines,
  harness and raw results. Everything is self-contained there, `node/` and `jre/` included.
- `engines.yaml` pins each engine (`version`, `source`, `commit`); `install_engine.sh`
  builds exactly that and the site shows it. Change them together with a new measurement.
- Every host must run the same builds. After changing an engine, copy it to all of them
  and compare checksums: a stale JerryScript on one host once cost it dozens of tests.
- The same goes for `$JSE/scripts-suite` and `$JSE/enginetests`: before a sweep compare
  checksums of all files between hosts (`LC_ALL=C sort`), not their number. A host that
  missed an update once measured jillclimb on 851 old scripts instead of 858.
- Give every sweep a new run name, or `collect.sh` picks up leftovers of an older one.
- `measure.sh` shares 10 GB between its jobs on hosts below 24 GB. LLRT needs PARALLEL=1.
  jillclimb's enginetests were killed there; give them `MEM=16G`.
- glibc 2.44 rounds cosh/sinh/expm1 near the end of the double range differently from
  2.43, so one scripts test depends on the host for engines that use the system libm.
  Take that test's result from a host with 2.43. gen_report.py uses `.retry.json` only for timeouts.

## Key paths under $JSE

- `$JSE/tools/test262-harness` — vendored harness; `bin/run.js` is the entry.
- `$JSE/tools/test262-harness/node_modules/eshost` — vendored eshost with our
  agents in `lib/agents/` + `lib/cli-agent.js`, `lib/runtime-lib.js`.
- `$JSE/tools/complyecma/` — copy of `scripts/` and `corpus/`, synced by `run_engine.sh`.
- `$JSE/results/<run>/<id>.<suite>.json` — raw results of a sweep (`.part` = unfinished).
- `$JSE/enginetests-raw/` — harvest; `$JSE/enginetests/` — curated suite. Never
  edit the latter: `curate_enginetests.py` rebuilds it (not during a sweep!).
- `$JSE/scripts-suite/` — curated copy of `$JSE/ekuma/testdata/scripts`; its harness is our
  ES5 port of Ekuma's (`corpus/scripts-harness/`), so check that for changes when updating.
- Tests from go-quickjs and Lumen live inside their Go/Rust code: `harvest_embedded.sh`
  records them with `tools/harvest-hooks/`, `harvest_embedded.js` turns them into
  files and `harvest_graaljs.py` takes GraalJS's; the header of `harvest_embedded.sh` lists
  the steps. It sums up steps done by hand and has not been run end to end. Recordings and
  single-case results: `corpus/recordings/` (they belong in `$JSE/upstream-src/embedded/`
  and `$JSE/results/cases-all/`). `corpus/embedded_alone.json` lists cases that disturb their
  neighbours when grouped into one file and so get a file of their own.
- jillclimb's scripts are files, so `harvest_jillclimb.js` records them without a hook;
  then `ONLY=jillclimb harvest_embedded.js` as for the others. Babel 8 is needed: the
  parser of test262-harness (7.4) silently drops scripts with BigInt or private names.
- When only one source's directory changed, measure that directory (`etree=`) on every
  engine and put it into the raw results with `merge_source.py` (not `collect.sh`,
  which would replace the full results with the partial ones).
- Rebuild enginetests with `curate_enginetests.py scan.json --syntax syntax.json` (both in
  `corpus/recordings/`), copy `$JSE/enginetests/` to every measurement host, and let
  `collect.sh` bring it back into `suite-src/`, which is what git tracks.
- After a sweep, run `retry_timeouts.py $JSE/results/<run>` on each host, but only
  after the sweep itself has finished. It works through one engine at a time; to share the
  work, give an idle host its own results directory with copies of some files.
- Before publishing, look at what passed before and fails now with a timeout, a crash or a lack
  of memory, and run those alone (`THREADS=1`, `tree=`/`etree=`/`stree=`): neighbours in
  the same sweep once cost jillclimb 17 tests.
- `measure.sh` itself prints `ALL-DONE` when its sweep ends; a chained job must wait
  on its own distinct marker, or it fires before the retries have run.

## Harness patches (reapplied by setup_harness.sh, keep idempotent)

- `eshost/lib/ConsoleAgent.js`: `MODULE_EXTENSION` static → rename temp file
  for module tests (llrt uses `.mjs`).
- `test262-stream/lib/index.js`: fixturePattern accepts `_FIXTURE` without
  `.js` (new test262 ships .bin/extensionless fixtures).
- `test262-harness/lib/agent-pool.js`: tolerate `Test262:AsyncTestFailure:`
  lines without `name: message` (ekuma `$DONE("string")`).

- `eshost/lib/ConsoleAgent.js`: records `this.lastExit` (by `install_agents.sh`);
  agents judge success by exit status, not by parsing output.

## Agent details (`agents/`, installed by `install_agents.sh`)

- `host-eval.cjs`: LLRT always loads a file as strict (module/CJS), so `llrt.js`
  runs script tests through this wrapper, which indirect-evals the source as a
  sloppy global Script and prints `Uncaught Name: msg` on error. Module tests go
  straight to `llrt` as `.mjs`. `install_agents.sh` copies it to `lib/`.
- `runtime-lib.js`: the `print` fallback binds `console.log` when it is defined, so
  a test that replaces `console` cannot swallow `$DONE`. A native
  `createRealm` that returns a bare global (Kiesel, Nova) is wrapped: the runtime is
  evaluated in the new realm and that realm's `$262` is returned.
- `corpus/harness/host.js`: in module tests the setup fixture runs before the
  adapter's prelude, so `ce.nativePrint` falls back to `console.log` on engines
  without a global `print` (Kiesel, LLRT). Editing host.js means re-curating.
- Lumen: measured with the standalone `lumen` shell, patched by `install_engine.sh`
  so scripts get a module loader for dynamic `import()` (as Lumen's own
  test262-runner does); without it 220 test262 files fail on the host, not the engine.
- GraalJS: native Community standalone, with the options its own test262 runner uses
  (staged features, Temporal, ShadowRealm; off by default, said on its page).
- go-quickjs (`goquickjs`) is go-quickjs/go-quickjs, not a cgo binding. Its `qjs` runs
  CommonJS and has no `$262`, so `tools/goquickjs-run` is built inside its tree
  (cmd/goquickjs-run); `bin/goquickjs-run-arm64` is the one for ARM hosts.
- quickjs-oxide: `qjs --test262` (cargo feature `test262-host`). Its `createRealm` and
  `$262.agent` exist but only throw, so the agent replaces them with our "not supported"
  throwers. It prints a thrown Test262Error as a bare `{ message: ... }`.
- jillclimb: its shell has no clock, modules or `$262`. `tools/jillclimb-run` is built
  inside its tree with the services of its conformance embedder, which `patch.py` makes
  print and tell the real time. Agents exclude the module loader there, so the agent
  passes `--agents` only to tests that use them. Running out of stack or memory ends the
  run instead of throwing, by design. Its Bazel build takes ten minutes and GBs of
  `work/bazel-root`.
- SpiderMonkey: Mozilla's own jsshell of a Firefox release, with that release's settings
  (features behind `--enable-*` stay off). The shell ignores the delay of `setTimeout`, and
  its workers end with their script; `jsshell.js` mends both, or `Atomics.waitAsync` hangs.
  The mozjs 45 sources are now only where the Mozilla tests were harvested from
  (`harvest_enginetests*.py`); nothing downloads them any more.
- Engines with `install: zoo` are built by `scripts/install_zoo.sh` from ivankra/javascript-zoo
  at a fixed revision, with our overlays from `tools/zoo/<id>/`. Each ends as `$JSE/zoo/<id>/run`
  with its own libraries beside it. Their agents are rows of one table, `agents/shells.js`; a new
  shell of that kind needs a row there and a one-line file with its name.
- After adding an engine, check that its agent tells passes from failures (a thrown error, an early
  error, a rejected promise, a module): several shells end with status 0 after an error.
- ChakraCore must be built with clang 19: a newer one miscompiles its number conversions, and
  hundreds of tests then fail without a hint.
- Brimstone and LibJS reserve their heap in one piece and need a higher `ulimit -d` (`measure.sh`).
- YantraJS needs `MEM=14G` with `PARALLEL=1` for test262, and hangs after an uncaught Test262Error:
  leave it out of `retry_timeouts.py`.
- Porffor compiles every test with a C compiler (2 s each) and keeps each program, 4 MB, in
  `~/.cache/porffor/build`: prune that during a sweep or the disk fills up.
- EchoJS compiles too, and on some module cycles its compiler loops, writing warnings by the gigabyte after the
  harness has given up on it: `tools/zoo/box/echojs-run` therefore limits its time and its log.
- StarlingMonkey is compiled ahead of time for the CPU of the machine that built it.
- Rhino: engine and shell are two jars since 1.8. The shell ends with status 3 and a line on
  stdout after an unhandled rejection; `rhino.js` ignores that, as for the others.
- `evalScript` of an agent gets test262-stream's record (`contents`, `attrs`), not a string.
- `dependencies.js`, `write-sources.js` replace eshost's files of the same name. eshost
  knew fixtures by bare file name and mixed up directories (~140 test262 files wrong on
  every engine); ours goes by path. It copies nothing from above the test's directory.
- The prelude must leave no global but `print` and `$262`; `host-vm.cjs` makes the
  runtime's own globals non-enumerable. A test enumerates the global object.
- JerryScript is built with its own test262 options (`--mem-heap=20480` etc., see
  `install_engine.sh`); the 512 KB default heap fails hundreds of tests.

## Suite semantics

- enginetests/scripts-suite includes must stay ES5: an ES6 construct there makes
  every test fail on Duktape, muJS, V7, Nashorn and Rhino.
- Harness code must also parse on the oldest engines. muJS knows `eval` only as a direct
  call (`geval = eval` fails), V7 has no accessors in object literals: either once failed
  every test that included the file. After changing the harness or adding a source, look
  for pairs of engine and source with no passes at all.
- Small engines fail on shared code in ways that look like their own failures (EchoJS once lost
  7,500 tests to one file). Known pitfalls: no hoisting of `Test262Error` in LebJS, no `arguments`
  in some functions, a shell's native `assert` (JerryScript, YantraJS), `Object.create` missing.
  When one source has almost no passes on one engine, run a few of its tests by hand first.
- Lines in `corpus/harness/` marked `agents/shells.js edits this line` are rewritten for single
  engines by the `edit` (or `plain`) key of their row in `agents/shells.js`. Change both together.
- `FAMILY` in gen_report.py names engines that share their origin; an enginetest that only its
  own family passes is not counted. A new engine can so change the number of tests.
- Missing `$262` hooks must throw `$262.x is not supported by this engine`;
  gen_report turns exactly that text into "not measurable".
- `enginetests` files carry `noStrict`/`onlyStrict` and run once.
- Every test without such a flag runs twice (sloppy + strict); gen_report uses
  fail-dominant merge per file.
- test262-stream auto-includes `assert.js`+`sta.js` from the suite's
  includesDir; `flags:[async]` pulls `doneprintHandle.js`. enginetests
  harness dir must contain all three (ours are in `corpus/harness`).
- Includes are prepended to test source → top-level `function` declarations
  hoist across the concatenation; test-local defs override shims.
- Harness bookkeeping must survive tests that tamper with built-ins on purpose
  (setters on `Array.prototype[0]`, patched `String.prototype.replace`, RegExp
  internals): append with `__ce.add` (defineProperty), use the saved method
  copies in host.js, no `arr[arr.length] =`, `push`, `join` or regexes.
  `add` also sets `length` itself: muJS does not grow it on defineProperty.
- Duktape tests carry upstream YAML metadata (`/*--- ... ---*/`): `custom` /
  `nonstandard` → "Duktape-only API"; `skip`, `duktape_config`, `timezone` →
  "Disabled or host-bound upstream" (`upstream_excluded()` in curate).

## Memory page

- `memory/measure.py` judges by peak memory with 64 and 256 steps (then 1,024). `driver.js` asks
  for a collection every eighth step; without that, lazy collectors look like leaks (an early
  version blamed Lumen and Node.js for garbage they do release).
- `--part i/n` splits by case, so every engine meets a case on the same machine. Merge with `--merge`.
  Keep `--jobs` low enough that nothing is killed: a leaking case peaks at 1 to 2 GB.
- The slow cases want `--kind slow --jobs 3`: they are timed.
- An engine that keeps even the control cases (Nova, whose shell never collects here) is left
  out of the matrix by `load_memory()` in report_site.py, not by name.
- Ekuma runs through `tools/ekuma-run`, built by `install_engine.sh ekuma`; copy it to every host.
- A row opens in place: `mem_detail()` writes it into the page, hidden, in the layout of `detail()` in
  browse.js; change both together. `memory/#<case>` opens that row, so keep the case ids.
- `mem_engine()` draws the same cells on every engine page, each linked to its row of the Memory page.
- After changing an engine's version, measure its memory again too (`--engines id`, then `--merge`
  with the old file first).

## Verification

- `python3 -c "import yaml; yaml.safe_load(open('engines.yaml'))"` — registry sanity.
- dash accepts one option per `ulimit` call; a combined call silently sets
  nothing, and one runaway goja test then swaps the whole host.
- `bash -n scripts/*.sh` — shell syntax.
- Smoke: `JSE=$PWD/work scripts/quickstart.sh <id> scripts` builds, measures and compares with
  `results/summary/`; `compare.py` does the last step for any run.
- Report: `python3 scripts/gen_report.py` (reads `results/raw/` and rewrites `results/summary/`;
  without raw results it reads the summary, with the same outcome) → `report/index.html` (+ `report/cat/*.html` per-category pages, `report/licenses/`).
- Report layout: `gen_report.py` = data, `report_site.py` = HTML, `scripts/site/*` =
  CSS/JS. `browse.js` `unpack()` must match `Site.pack()` / `build()` row order.
  Asset URLs carry `?v=<hash>` so cached data never meets newer HTML.
- Opening a test loads its source and every engine's message from `assets/t/<n>.js`
  (`Site.shards()`, `info()` in browse.js: same hash and `SHARDS` on both sides). Messages
  go through `clean_msg()` in gen_report: no host paths, no line numbers that count the
  harness. test262 sources come from `suite-src/test262`, filled by `collect.sh`.
- The site shows two suites: test262 and "stress tests" (`scripts` + `enginetests`, `RAW` in
  report_site.py). Everything before the site (measuring, `results/`) keeps the two names.
- `scripts/categories.py` sorts the stress tests by path, description and source; run it with
  a number to see a random sample. The order of its families is the order of the lights.
- The field of lights: `Site._field()` writes `assets/field.js` (verdicts) and `paths.js` (test
  names) in one order; `layout()` in common.js relies on it. Pages without a field don't load them.
- Treat engines alike: the front page opens on all of them together, orders come from scores or
  names, and no engine is a default, an example in prose or a highlight.
- Tables with a column per engine get their number as `--n` and derive their widths from it; numbers
  in them carry no percent sign. Look at them again when engines are added.
- Dark theme only; passing is JavaScript yellow (`--js`), the second engine of a comparison cyan.
  Heat cells flip their ink at 45% (`heat` in report_site.py). `og_cards.py` repeats the colours.
- `assets/font.woff2` is a Latin subset of Adwaita Sans; `font-OFL.txt` must stay beside it.
  A character outside the subset falls back to the system font.
- A row opens through `slide()` in browse.js, on `.fold` inside the detail row; its height must be able to reach 0, so padding
  belongs to the element inside. Measure animations in headless Chrome: the hidden browser pane draws too few frames.
- `MOVED` in report_site.py keeps old addresses alive as redirects; add to it when a page moves.
- Engine pages show `homepage` (official site link) and `about` (a short description,
  written from the project's own site) from engines.yaml; give a new engine both.
  An engine without results yet is left out of the report.
- Logo: `scripts/logo.py` holds the ComplyECMA wordmark (the y of Comply is a yellow
  check) as SVG paths: `svg()` for the header, `favicon()` for the tab icon, and
  `og_cards.py` uses it for the cards. Glyphs are traced from Adwaita Sans (OFL).
- Link previews: every `Site.shell()` call needs `desc=` and `card=`. `og_cards.py` draws
  `report/og/*.png` with Chrome; unchanged cards come from `results/og-cache/`.
- Publish: `scripts/deploy.sh` rsyncs `report/` to `$DEPLOY_TARGET`; server setup is in its
  header and `scripts/comply-ecma.nginx`.
- Licenses: a new source of tests needs its text in `enginetests/licenses/`, an entry in
  `LIC_FILES` (gen_report.py), and a row in `enginetests/SOURCES.md` and `THIRD_PARTY.md`.
