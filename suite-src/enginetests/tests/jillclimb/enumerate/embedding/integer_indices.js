/*---
description: jillclimb enumerate::embedding::integer_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Int16Array(2), names = "";
a.tag = 7;
a[Symbol()] = 3;
for (let k in a) names += k + " ";
checkEval(names === "0 1 tag ", "true");


;__ce.end(undefined);
