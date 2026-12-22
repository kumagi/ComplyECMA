/*---
description: jillclimb reflect_builtin::embedding::property_effects_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {};
checkEval(!Reflect.setPrototypeOf(o, o) && Reflect.getPrototypeOf(o) === Object.prototype, "true");


;__ce.end(undefined);
