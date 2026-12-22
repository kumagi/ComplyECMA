/*---
description: jillclimb view_reference::indices_and_names_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2);
a[9007199254740993n] = 3;
checkEval(a["9007199254740993"] === 3 && a[9007199254740992n] === undefined, "true");


;__ce.end(undefined);
