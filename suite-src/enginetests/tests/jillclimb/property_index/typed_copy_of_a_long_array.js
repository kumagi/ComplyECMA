/*---
description: jillclimb property_index::typed_copy_of_a_long_array
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = Array(16384).fill(7);
const copy = new Int16Array(a);
let sum = 0;
for (let i = 0; i < 16384; i++) sum += a[i];
a[0] = 42;
checkEval(sum === 7 * 16384 && a[0] === 42 && copy[0] === 7 && copy[16383] === 7, "true");


;__ce.end(undefined);
