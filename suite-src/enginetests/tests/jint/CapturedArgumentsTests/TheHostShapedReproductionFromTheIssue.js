/*---
description: jint CapturedArgumentsTests::TheHostShapedReproductionFromTheIssue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { return () => arguments[0]; }
const h = f("first");
f("second");
;
checkEval(h(), "first");
const k = f({ v: 1 });
;
checkEval(typeof k(), "object");
checkEval(k().v, "1");

;__ce.end(undefined);
