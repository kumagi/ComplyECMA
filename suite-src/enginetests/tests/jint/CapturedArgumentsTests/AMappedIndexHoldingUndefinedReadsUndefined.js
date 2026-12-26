/*---
description: jint CapturedArgumentsTests::AMappedIndexHoldingUndefinedReadsUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { a = undefined; Object.defineProperty(arguments, '0', { writable: false }); a = 7; return arguments[0]; } checkEval(f(1), "undefined");

;__ce.end(undefined);
