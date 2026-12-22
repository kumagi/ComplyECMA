/*---
description: jillclimb lower_iteration::iteration::enumerable_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
for (let k in { 3: 0, 1: 0, 2: 0 }) n = n * 10 + (+k);
checkEval(n, "123");


;__ce.end(undefined);
