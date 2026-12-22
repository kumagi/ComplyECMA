/*---
description: jillclimb template::tagged_execution_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let f = (s, a, b) => a === 1 && b === 2 && n === 2;
checkEval(f`${++n}${++n}`, "true");


;__ce.end(undefined);
