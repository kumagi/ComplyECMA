/*---
description: jillclimb vm_reference::deletion_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, 2];
checkEval(delete a[0] && a.length === 2 && !(0 in a) && !(delete a.length), "true");


;__ce.end(undefined);
