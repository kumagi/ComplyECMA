/*---
description: jint ArrayFromConstructorTests::FilterDoesNotWriteALengthTheSpecNeverWrites
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
a.constructor = { [Symbol.species]: Uint8Array };
var out = a.filter(function () { return false; });
checkEval(JSON.stringify([out instanceof Uint8Array, out.length]), "[true,0]");

;__ce.end(undefined);
