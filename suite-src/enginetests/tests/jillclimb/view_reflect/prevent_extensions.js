/*---
description: jillclimb view_reflect::prevent_extensions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
checkEval(Object.preventExtensions(a) === a && !Object.isExtensible(a)
  && Reflect.preventExtensions(a) && Reflect.set(a, 0, 9) && a[0] === 9
  && !Reflect.set(a, "name", 7), "true");


;__ce.end(undefined);
