/*---
description: jillclimb view_reflect::prevent_extensions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 2 });
var fixed = new Uint8Array(b, 0, 1), tracking = new Uint8Array(b);
var threw = false;
try {
  Object.preventExtensions(fixed);
} catch (e) {
  threw = e instanceof TypeError;
}
checkEval(threw && !Reflect.preventExtensions(tracking) && Reflect.isExtensible(fixed)
  && Reflect.isExtensible(tracking), "true");


;__ce.end(undefined);
