/*---
description: jillclimb view_reflect::define_element
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
var v = {
  valueOf: function() {
    throw 9;
  },
};
checkEval(!Reflect.defineProperty(a, 0, { value: v, writable: false })
  && !Reflect.defineProperty(a, 0, { enumerable: false })
  && !Reflect.defineProperty(a, 0, { configurable: false })
  && !Reflect.defineProperty(a, 0, { get: undefined })
  && !Reflect.defineProperty(a, 2, { value: v })
  && Reflect.defineProperty(a, 0, {}), "true");


;__ce.end(undefined);
