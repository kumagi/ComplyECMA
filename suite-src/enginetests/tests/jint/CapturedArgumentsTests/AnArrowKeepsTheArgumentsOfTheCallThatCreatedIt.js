/*---
description: jint CapturedArgumentsTests::AnArrowKeepsTheArgumentsOfTheCallThatCreatedIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { return () => arguments[0] + arguments.length; } var hs = []; for (var i = 0; i < 200; i++) { hs.push(f(i, { v: i })); } var t = 0; for (var j = 0; j < 200; j++) { t += hs[j](); } checkEval(t, "20300");

;__ce.end(undefined);
