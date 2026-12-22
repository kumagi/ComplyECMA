/*---
description: jillclimb view_reflect::distinct_receiver_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), b = {};
Object.defineProperty(b, "0", {
  set: function() {
    throw 8;
  },
});
checkEval(!Reflect.set(a, 0, 9, b) && !Reflect.set(a, 0, 9, Object.preventExtensions({})), "true");


;__ce.end(undefined);
