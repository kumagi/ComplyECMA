/*---
description: jillclimb typed_transform::filter_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([7n, -1n]), o = {};
a.constructor = o;
o[Symbol.species] = BigUint64Array;
var b = a.filter(x => x < 0n);
checkEval(b.length === 1 && b[0] === 18446744073709551615n, "true");


;__ce.end(undefined);
