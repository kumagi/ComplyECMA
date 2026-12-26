# Inputs for rebuilding the enginetests suite

Only needed by `curate_enginetests.py` and `harvest_embedded.js`; to run the
suite, use `suite-src/`. Unpack with `xz -d`.

| file | what | made by |
|---|---|---|
| `goquickjs.jsonl`, `goquickjs-2.jsonl` | every script go-quickjs's own tests evaluate, with its result, from two runs | `harvest_embedded.sh` |
| `lumen.jsonl` | the same for Lumen | `harvest_embedded.sh` |
| `jillclimb.jsonl` | the scripts beside jillclimb's Rust tests, with the value jillclimb gives | `harvest_jillclimb.js` |
| `njs-unit`, `otto`, `jint`, `kodjodevf`, `ssrlive`, `sandboxjs` (`.jsonl`) | scripts that stand as strings in these projects' tests, with the value the test expects | `harvest_strings.py` |
| `revisions.json` | the revisions they were made from, and GraalJS's | |
| `cases-all.tar` | each recorded case run alone on eight engines; decides which are kept | `harvest_embedded.js cases`, `measure.sh` |
| `cases-jillclimb.tar` | the same for jillclimb's scripts (`ONLY=jillclimb`) | |
| (not kept) | the same for the sources of `harvest_strings.py`: run `ONLY=njs-unit,otto,jint,kodjodevf,ssrlive,sandboxjs harvest_embedded.js cases` and measure again | |
| `scan.json` | syntax goal, strictness and free globals of every harvested test | `corpus_scan.js` |
| `syntax.json` | whether V8 or JavaScriptCore parses it | `check_syntax.js` |

go-quickjs is MIT-licensed, Copyright (c) 2026 The go-quickjs Authors; Lumen is
MIT-licensed, Copyright (c) 2026 Lucid Softworks limited; jillclimb
is licensed under Apache-2.0, Copyright 2026 OpenAI; njs and Jint are under
BSD-2-Clause, otto, js_interpreter, ssrlive/javascript and SandboxJS under MIT. See
`enginetests/licenses/`.
