/*---
description: jillclimb typed_slice::constructor_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([1n, -1n]), owner = {};
a.constructor = owner;
owner[Symbol.species] = BigUint64Array;
var r = a.slice(-1);
checkEval(r[0] === 18446744073709551615n, "true");


;__ce.end(undefined);
