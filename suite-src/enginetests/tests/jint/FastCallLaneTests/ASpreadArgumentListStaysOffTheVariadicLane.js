/*---
description: jint FastCallLaneTests::ASpreadArgumentListStaysOffTheVariadicLane
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(xs) { return Math.max(...xs); }
const out = [f([1, 2]), f([5, 3, 9]), f([])];
const a = [];
function g(xs) { return a.push(...xs); }
out.push(g([1, 2]), g([3]), a.length);
checkEval(out.join(","), "2,9,-Infinity,2,3,3");

;__ce.end(undefined);
