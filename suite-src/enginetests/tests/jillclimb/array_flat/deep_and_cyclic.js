/*---
description: jillclimb array_flat::deep_and_cyclic
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [];
a[0] = a;
const result = a.flat(4000);
checkEval(result !== a && result.length === 1 && result[0] === a, "true");


;__ce.end(undefined);
