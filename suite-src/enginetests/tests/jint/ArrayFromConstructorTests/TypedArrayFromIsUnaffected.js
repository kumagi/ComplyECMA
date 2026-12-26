/*---
description: jint ArrayFromConstructorTests::TypedArrayFromIsUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = Uint8Array.from([]);
JSON.stringify([out instanceof Uint8Array, out.length]);
;
var out = Uint8Array.from([1, 2, 3]);
checkEval(JSON.stringify([out instanceof Uint8Array, out.length, out[0], out[2]]), "[true,3,1,3]");

;__ce.end(undefined);
