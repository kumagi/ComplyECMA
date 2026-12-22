/*---
description: jillclimb object_builtin::embedding::intercepted_prototypes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let v,
  p = new Proxy(
    {},
    {
      get(t, k, r) {
        v = r;
        return function() {
          "use strict";
          return this;
        };
      },
    },
  );
Reflect.deleteProperty(Number.prototype, "toString");
Object.setPrototypeOf(Number.prototype, p);
checkEval(Object.prototype.toLocaleString.call(2) === 2 && v === 2, "true");


;__ce.end(undefined);
