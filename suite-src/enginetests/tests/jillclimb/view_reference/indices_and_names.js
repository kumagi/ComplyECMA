/*---
description: jillclimb view_reference::indices_and_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2);
a[-0] = 259;
a["-0"] = 17;
a["00"] = 99;
checkEval(a[0] === 3 && a["-0"] === undefined && a["00"] === 99, "true");


;__ce.end(undefined);
