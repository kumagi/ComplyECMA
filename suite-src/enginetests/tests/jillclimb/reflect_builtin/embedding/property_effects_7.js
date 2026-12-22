/*---
description: jillclimb reflect_builtin::embedding::property_effects_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = { x: 9 };
checkEval(Reflect.deleteProperty(o, "x") && !Reflect.has(o, "x"), "true");


;__ce.end(undefined);
