/*---
description: jillclimb vm_reference::deletion_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {};
o[9007199254740993n] = 1;
checkEval(delete o[9007199254740993n] && o["9007199254740993"] === undefined, "true");


;__ce.end(undefined);
