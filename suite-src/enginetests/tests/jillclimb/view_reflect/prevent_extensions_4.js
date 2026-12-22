/*---
description: jillclimb view_reflect::prevent_extensions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2);
a.buffer.transfer();
checkEval(Reflect.preventExtensions(a) && !Object.hasOwn(a, 0)
  && !Reflect.set(a, "extra", 1), "true");


;__ce.end(undefined);
