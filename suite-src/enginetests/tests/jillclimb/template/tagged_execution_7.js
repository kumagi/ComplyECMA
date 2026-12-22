/*---
description: jillclimb template::tagged_execution_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = s => s;
let a = f`x`;
a[0] = 0;
a.raw[0] = 1;
a.raw = 2;
checkEval(a[0] === "x" && a.raw[0] === "x", "true");


;__ce.end(undefined);
