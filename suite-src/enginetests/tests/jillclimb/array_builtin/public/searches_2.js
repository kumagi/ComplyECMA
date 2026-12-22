/*---
description: jillclimb array_builtin::public::searches_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = Array.of(3, 5, 7);
checkEval(a.at(-1) === 7 && a.at(-3) === 3 && a.at(-4) === undefined, "true");


;__ce.end(undefined);
