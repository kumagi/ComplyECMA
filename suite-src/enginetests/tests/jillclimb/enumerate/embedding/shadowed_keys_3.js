/*---
description: jillclimb enumerate::embedding::shadowed_keys_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let child = Object.create(new Proxy({ 0: 1 }, {})), count = 0;
Object.defineProperty(child, 0, { value: 2 });
for (let k in child) count++;
checkEval(count === 0, "true");


;__ce.end(undefined);
