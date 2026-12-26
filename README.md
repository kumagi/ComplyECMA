# ComplyECMA

How closely do JavaScript engines follow ECMAScript, and what do they do with
JavaScript written to break them? ComplyECMA runs the same three test suites on
58 engines and publishes every single verdict:

**<https://comply-ecma.kumagi.com/>**

| suite | what | tests |
|---|---|---|
| `test262` | the official conformance suite, at a [pinned revision](results/test262-revision.txt) | 54,110 |
| `scripts` | adversarial and regression scripts of [Ekuma](https://github.com/hajimehoshi/ekuma) | 915 |
| `enginetests` | regression tests of 26 engine projects, [curated](enginetests/SOURCES.md) | 20,720 |

The site shows the last two together as "stress tests", sorted into 16 categories by what
they test (`scripts/categories.py`).

The engines and the exact versions measured are in [engines.yaml](engines.yaml).

## Try it

On x86-64 Linux with git, curl, rsync, unzip, a C compiler, CMake and Python 3
with PyYAML:

```sh
export JSE=$PWD/work             # everything is downloaded and built below this
scripts/quickstart.sh quickjs    # any id from engines.yaml, except ekuma
```

This builds the pinned QuickJS-NG, sets up the test harness, runs the `scripts`
suite and compares the outcome with the published one, test by test. Give a
second argument for another suite: `enginetests`, or `test262`, which takes from
minutes to hours depending on the engine. `THREADS=8` uses more cores (default 4).

Some engines need more to build: Boa, Nova, Lumen and quickjs-oxide a Rust
toolchain (rustup); Hermes and JerryScript CMake; Kiesel, Goja and go-quickjs fetch Zig
or Go themselves. jillclimb fetches Bazel, which brings compilers of its own (several GB).
Prebuilt and quick to try: `bun`, `llrt`, `graaljs`, `beastjs`, `rhino`, `nashorn`.
The 34 engines with `install: zoo` are built in containers by the recipes of
[javascript-zoo](https://github.com/ivankra/javascript-zoo) and need only podman or
docker, but a lot of disk space: up to 10 GB for one engine. EchoJS and Wine also run in
a container (`tools/zoo/box/in.sh`).

Expect the same verdicts, except on a slow machine: a few tests come close to the
limits on time and then fail with "timed out" or "killed by SIGKILL". Building all
engines from a fresh clone on an i7-8700 changed 9 of about 17,500 verdicts of
`scripts`, 8 of them for that reason.

The tests are hostile on purpose. `measure.sh` limits each one to 60 s of CPU and
3 GB of memory, and the whole run too where systemd is available.

To build the site from the results in this repository (needs Pillow, and Chrome or
Chromium for the link previews):

```sh
scripts/fetch_test262.sh         # test sources shown on the site
python3 scripts/gen_report.py    # writes report/
python3 -m http.server -d report
```

## What is in the repository

| path | what |
|---|---|
| `engines.yaml` | the engines: version, commit, how to run them |
| `suite-src/` | the curated tests, ready to run |
| `results/summary/` | every verdict and error message, as sorted text: a diff shows what a new version changed |
| `results/excluded.*.json` | tests left out, with the reason for each |
| `memory/` | programs that make garbage, and `measure.py`, which checks who gives it back |
| `results/memory.json` | what `memory/measure.py` found |
| `agents/` | how to run each engine under [eshost](https://github.com/tc39/eshost) |
| `corpus/` | harness files the tests load, and the inputs to rebuild the suite |
| `tools/` | command-line runners for engines without a suitable one, and our changes to the zoo's recipes (`tools/zoo/`) |
| `scripts/` | everything else, see below |

Raw measurements (about 1 GB) and the generated site are not included.

## What counts

1. **Only ECMAScript.** `scripts/curate_enginetests.py` drops tests of shell
   APIs, WebAssembly, error texts and so on, by rule and with a recorded reason
   ([shown on the site](https://comply-ecma.kumagi.com/tests/excluded/)). Rules
   that match words can misfire, so their matches were also run: whatever passes
   on V8, JavaScriptCore, QuickJS and Boa stays (`corpus/portable.json`).
   `gen_report.py` finally drops tests that no engine outside their own project
   passes.
2. **One harness for all.** Tests load their project's real helper files plus
   `corpus/harness/host.js`, an ES5 stand-in for every shell function.
3. **Not measurable is not failed.** If an engine's shell cannot provide a
   `$262` hook, the result is kept apart and left out of the score.

## Measuring everything

```sh
bash scripts/bootstrap.sh
bash scripts/install_engine.sh node            # the harness runs on it
bash scripts/install_all.sh                    # or install_engine.sh <id>
bash scripts/setup_harness.sh
bash scripts/fetch_test262.sh
bash scripts/install_suites.sh
RUN=v1 bash scripts/run_engine.sh <id> all     # or run_all.sh
python3 scripts/retry_timeouts.py $JSE/results/v1   # timeouts again, without the crowd
bash scripts/collect.sh v1                     # into results/raw/
python3 scripts/gen_report.py
```

To spread the work over several machines, copy `scripts/hosts.example.sh` to
`scripts/hosts.local.sh`; `install_engine.sh` and `retry_timeouts.py` run on the
machine itself.

Ekuma is a Go library without a command line and goes through its own test
runner; `run_engine.sh ekuma` starts `measure_ekuma.sh` for that. The `scripts`
suite comes from its repository, so a new Ekuma means rebuilding that suite
(`curate_enginetests.py --scripts-only`) and measuring it again on every engine.

### Memory

`python3 memory/measure.py out.json` runs the programs of `memory/` on every
engine under `$JSE` and needs GNU time. Copy the result to `results/memory.json`
and run `gen_report.py`. These results are shown on a page of their own and count
towards no score. A new case is one file: `step(i)` handles about 1 MiB that
nothing needs afterwards.

### Adding an engine

An entry in `engines.yaml`, a case in `scripts/install_engine.sh`, an agent in
`agents/` that says how to run a file and recognise an error, and the binary's
path in `scripts/measure.sh`.

### Rebuilding the suites

Only needed to change what is in them. The upstream checkouts go to
`$JSE/upstream-src/`, at the revisions in
[enginetests/SOURCES.md](enginetests/SOURCES.md):

```
harvest_enginetests.py, harvest_enginetests_extra.py   upstream tests -> $JSE/enginetests-raw
harvest_embedded.sh/.js   tests kept inside go-quickjs's Go and Lumen's Rust code
harvest_jillclimb.js      scripts beside jillclimb's Rust tests, recorded for harvest_embedded.js
harvest_graaljs.py        GraalJS's own tests
corpus_scan.js            parse every raw test: goal, strictness, free globals
check_syntax.js           which raw tests a runtime's own parser accepts
curate_enginetests.py     raw tests -> the suites (+ excluded.json)
```

The `.js` steps need @babel/parser 8 and @babel/traverse; their outputs are in
[corpus/recordings/](corpus/recordings/).

## License

What was written for ComplyECMA is under the [MIT license](LICENSE). The tests
are not: each keeps the license of the project it was taken from (MIT, BSD, 0BSD,
Apache-2.0, UPL-1.0, MPL-2.0 and, for two files, GPL-2.0).
[THIRD_PARTY.md](THIRD_PARTY.md) lists them.
