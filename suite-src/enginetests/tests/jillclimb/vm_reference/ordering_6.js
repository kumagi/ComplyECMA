/*---
description: jillclimb vm_reference::ordering_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {};
obj[18446744073709551617n] = 7;
checkEval(obj["18446744073709551617"] === 7 && obj[0x10000000000000001n] === 7, "true");


;__ce.end(undefined);
