/*---
description: jillclimb array_builtin::public::constructor_prototype_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ctor = new Proxy(function() {}, {
  get() {
    return null;
  },
});
let a = Reflect.construct(Array, [], ctor);
checkEval(Array.isArray(a) && Object.getPrototypeOf(a) === Array.prototype, "true");


;__ce.end(undefined);
