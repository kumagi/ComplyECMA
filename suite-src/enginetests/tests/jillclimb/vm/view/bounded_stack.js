/*---
description: jillclimb vm::view::bounded_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(16);
var d = new DataView(b);
d.setBigInt64(8, "-18446744073709551617", true);
var c = new BigUint64Array(new BigUint64Array(b));
checkEval(c.at(-1) === 18446744073709551615n, "true");


;__ce.end(undefined);
