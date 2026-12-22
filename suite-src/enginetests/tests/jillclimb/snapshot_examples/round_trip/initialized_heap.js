/*---
description: jillclimb snapshot_examples::round_trip::initialized_heap
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"\\uD800test\";\n"), "\ud800test");

;__ce.end(undefined);
