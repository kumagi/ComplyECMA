/*---
description: jillclimb view_reflect::own_element_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
a["01"] = 3;
a[9007199254740993n] = 7;
var k = Symbol();
a[k] = 4;
checkEval(Reflect.get(a, "01") === 3 && Reflect.get(a, 9007199254740993n) === 7
  && Reflect.has(a, k) && a.propertyIsEnumerable(k)
  && Reflect.deleteProperty(a, k) && !Object.hasOwn(a, k), "true");


;__ce.end(undefined);
