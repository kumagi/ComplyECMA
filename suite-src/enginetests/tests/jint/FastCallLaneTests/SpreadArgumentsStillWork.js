/*---
description: jint FastCallLaneTests::SpreadArgumentsStillWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const args = [1, 3];
checkEval("abcdef".substring(...args) + "," + Math.max(...[1, 9, 4]), "bc,9");

;__ce.end(undefined);
