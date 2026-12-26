/*---
description: jint ArrayFromConstructorTests::ArrayFromPassesTheLengthToAGenuineConstructorOnTheArrayLikePath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C(n) { this.argCount = arguments.length; this.arg = n; }
var out = Array.from.call(C, { length: 2, 0: 'a', 1: 'b' });
checkEval(JSON.stringify([out instanceof C, out.argCount, out.arg, out.length, out[0], out[1]]), "[true,1,2,2,\"a\",\"b\"]");

;__ce.end(undefined);
