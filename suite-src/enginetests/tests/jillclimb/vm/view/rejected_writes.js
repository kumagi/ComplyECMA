/*---
description: jillclimb vm::view::rejected_writes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
var b = new ArrayBuffer(4);
var d = new DataView(b);
d.setUint32(1, 99);

});

;__ce.end(undefined);
