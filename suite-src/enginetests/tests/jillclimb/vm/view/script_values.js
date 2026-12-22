/*---
description: jillclimb vm::view::script_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(8);
var d = new DataView(b);
d.setBigInt64(0, 18446744073709551618n, true);
checkEval(new BigUint64Array(b).at(0) === 2n, "true");


;__ce.end(undefined);
