/*---
description: jillclimb view_reflect::own_element
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2);
a[0] = 257;
var d = Object.getOwnPropertyDescriptor(a, -0);
checkEval(d.value === 1 && d.writable && d.configurable && d.enumerable
  && Object.hasOwn(a, 0n) && a.hasOwnProperty(1) && a.propertyIsEnumerable(0)
  && !Reflect.deleteProperty(a, 0), "true");


;__ce.end(undefined);
