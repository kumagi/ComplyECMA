/*---
description: jillclimb reflect_builtin::embedding::property_effects_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [9];
let s = Symbol();
a[s] = 2;
let k = Reflect.ownKeys(a);
checkEval(k[0] === "0" && k[1] === "length" && k[2] === s, "true");


;__ce.end(undefined);
