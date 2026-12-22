/*---
description: jillclimb view_reflect::distinct_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), b = {};
var v = {
  valueOf: function() {
    throw 1;
  },
};
checkEval(Reflect.set(a, 0, v, b) && b[0] === v && a[0] === 0 && Reflect.set(a, 7, v, b)
  && !Object.hasOwn(b, 7), "true");


;__ce.end(undefined);
