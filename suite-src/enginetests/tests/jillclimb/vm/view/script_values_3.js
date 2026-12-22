/*---
description: jillclimb vm::view::script_values_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8);
var d = new DataView(b);
d.setInt8(4, -17);
var n = b.transfer(7);
checkEval(new Int8Array(n).at(4) === -17, "true");


;__ce.end(undefined);
