/*---
description: jillclimb vm_reference::deletion_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let k = Symbol();
let p = {};
p[k] = 1;
let o = Object.create(p);
o[k] = 2;
checkEval(delete o[k] && delete o[k] && o[k] === 1, "true");


;__ce.end(undefined);
