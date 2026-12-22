/*---
description: jillclimb vm_forward::bound_instance_method
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() {}
const b = C.bind(null);
let order = 0;
Reflect.defineProperty(C, Symbol.hasInstance, {
  get() {
    if (this !== C) throw 1;
    order = 1;
    return function(x) {
      if (this !== C) throw 2;
      order = order * 10 + x;
      return 1;
    };
  },
});
if (!b[Symbol.hasInstance](3)) throw 3;
checkEval(order, "13");


;__ce.end(undefined);
