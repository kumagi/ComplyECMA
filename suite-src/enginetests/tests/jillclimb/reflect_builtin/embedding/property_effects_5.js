/*---
description: jillclimb reflect_builtin::embedding::property_effects_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {};
checkEval(Reflect.preventExtensions(o) && !Reflect.set(o, "x", 1), "true");


;__ce.end(undefined);
