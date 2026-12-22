/*---
description: jillclimb builtin_work::isolated_sorts
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const src = [10, 2, 1];
const copy = src.toSorted();
const same = src.sort((a, b) => a - b);
checkEval(copy !== src && same === src && copy[1] === 10 && src[1] === 2, "true");


;__ce.end(undefined);
