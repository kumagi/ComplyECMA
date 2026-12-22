/*---
description: jillclimb typed_transform::map_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Float64Array([1.5, 2.5, -3]), o = {};
a.constructor = o;
o[Symbol.species] = Uint8ClampedArray;
var b = a.map(x => x);
checkEval(b[0] === 2 && b[1] === 2 && b[2] === 0, "true");


;__ce.end(undefined);
