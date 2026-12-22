/*---
description: jillclimb lower_iteration::iteration::enumerable_keys_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
for (let k in [1, , 2]) n += 1 + (+k);
checkEval(n, "4");


;__ce.end(undefined);
