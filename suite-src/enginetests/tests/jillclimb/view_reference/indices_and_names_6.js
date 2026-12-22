/*---
description: jillclimb view_reference::indices_and_names_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
a[-1180591620717411303423n] = 11;
a[1180591620717411303424n] = 9;
checkEval(a[-1180591620717411303423n] + a[1180591620717411303424n] === 20, "true");


;__ce.end(undefined);
