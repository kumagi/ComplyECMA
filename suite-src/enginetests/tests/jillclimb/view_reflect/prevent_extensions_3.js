/*---
description: jillclimb view_reflect::prevent_extensions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(1, { maxByteLength: 3 });
var fixed = new Uint8Array(b, 0, 1), tracking = new Uint8Array(b);
var ok = Reflect.preventExtensions(fixed);
b.grow(2);
checkEval(ok && !Reflect.isExtensible(fixed) && !Reflect.preventExtensions(tracking)
  && fixed.length === 1 && tracking.length === 2, "true");


;__ce.end(undefined);
