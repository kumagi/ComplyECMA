/*---
description: jillclimb template::tagged_execution
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = s => s;
let g = () => f`x`;
let a = g();
let b = g();
checkEval(a === b && a.raw === b.raw && a !== f`x`, "true");


;__ce.end(undefined);
