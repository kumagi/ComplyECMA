# Inputs for rebuilding the enginetests suite

Only needed by `curate_enginetests.py` and `harvest_embedded.js`; to run the
suite, use `suite-src/`. Unpack with `xz -d`.

| file | what | made by |
|---|---|---|
| `goquickjs.jsonl`, `goquickjs-2.jsonl` | every script go-quickjs's own tests evaluate, with its result, from two runs | `harvest_embedded.sh` |
| `lumen.jsonl` | the same for Lumen | `harvest_embedded.sh` |
| `revisions.json` | the revisions they were made from, and GraalJS's | |
| `cases-all.tar` | each recorded case run alone on eight engines; decides which are kept | `harvest_embedded.js cases`, `measure.sh` |
| `scan.json` | syntax goal, strictness and free globals of every harvested test | `corpus_scan.js` |
| `syntax.json` | whether V8 or JavaScriptCore parses it | `check_syntax.js` |

go-quickjs is MIT-licensed, Copyright (c) 2026 The go-quickjs Authors; Lumen is
MIT-licensed, Copyright (c) 2026 Lucid Softworks limited. See
`enginetests/licenses/`.
