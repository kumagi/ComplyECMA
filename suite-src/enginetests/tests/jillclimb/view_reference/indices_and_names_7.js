/*---
description: jillclimb view_reference::indices_and_names_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(3);
a[1] = 5;
var d = new DataView(a.buffer);
checkEval(d.getUint8(1) === 5 && a.length === 3, "true");


;__ce.end(undefined);
