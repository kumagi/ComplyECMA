/*---
description: jillclimb view_reflect::own_element_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(0);
Uint8Array.prototype[0] = 99;
checkEval(!Reflect.has(a, 0) && Reflect.get(a, 0, {}) === undefined
  && Reflect.deleteProperty(a, 0)
  && Reflect.getOwnPropertyDescriptor(a, 0) === undefined
  && !Object.hasOwn(a, "-0"), "true");


;__ce.end(undefined);
