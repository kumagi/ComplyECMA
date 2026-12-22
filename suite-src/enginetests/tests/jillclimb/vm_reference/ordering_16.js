/*---
description: jillclimb vm_reference::ordering_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = { [null]: 1, [undefined]: 2 };
checkEval(obj.null === 1 && obj.undefined === 2, "true");


;__ce.end(undefined);
