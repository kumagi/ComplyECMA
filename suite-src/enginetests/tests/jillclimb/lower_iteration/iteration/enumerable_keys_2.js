/*---
description: jillclimb lower_iteration::iteration::enumerable_keys_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, o = { __proto__: { a: 7, c: 2 }, b: 3, a: 4 };
for (const k in o) n = n * 10 + o[k];
checkEval(n, "342");


;__ce.end(undefined);
