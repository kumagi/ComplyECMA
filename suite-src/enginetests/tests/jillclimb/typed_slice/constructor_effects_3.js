/*---
description: jillclimb typed_slice::constructor_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([4, 8]);
var o = {};
a.constructor = o;
o[Symbol.species] = null;
var r = a.slice();
checkEval(r.constructor === Uint8Array && r[1] === 8 && r.buffer !== a.buffer, "true");


;__ce.end(undefined);
