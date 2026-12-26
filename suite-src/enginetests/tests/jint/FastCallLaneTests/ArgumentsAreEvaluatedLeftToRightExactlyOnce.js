/*---
description: jint FastCallLaneTests::ArgumentsAreEvaluatedLeftToRightExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const order = [];
function a() { order.push("a"); return 0; }
function b() { order.push("b"); return 2; }
const out = "hello".substring(a(), b());
checkEval(out + "|" + order.join(","), "he|a,b");

;__ce.end(undefined);
