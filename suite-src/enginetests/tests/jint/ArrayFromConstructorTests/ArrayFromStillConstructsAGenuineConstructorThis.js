/*---
description: jint ArrayFromConstructorTests::ArrayFromStillConstructsAGenuineConstructorThis
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() { this.constructed = true; }
var out = Array.from.call(C, [1, 2]);
checkEval(JSON.stringify([Array.isArray(out), out instanceof C, out.constructed, out.length, out[0], out[1]]), "[false,true,true,2,1,2]");

;__ce.end(undefined);
