/*---
description: jillclimb policy::integration::storage::execution_storage_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let m = new Map();
for (let j = 0; j < 10; j++) { m.set(j, 2 * j); }
checkEval(m.get(9) === 18 && m.size === 10, "true");


;__ce.end(undefined);
