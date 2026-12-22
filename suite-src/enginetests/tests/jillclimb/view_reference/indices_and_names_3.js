/*---
description: jillclimb view_reference::indices_and_names_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(0);
Int8Array.prototype[0] = 19;
Int8Array.prototype.NaN = 23;
checkEval(a[0] === undefined && a[NaN] === undefined, "true");


;__ce.end(undefined);
