/*---
description: jint FastCallLaneTests::OptionalCallAndOptionalChainingStillWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = "abc";
const missing = undefined;
checkEval((s?.charAt(1) ?? "?") + "," + (missing?.charAt(1) ?? "?"), "b,?");

;__ce.end(undefined);
