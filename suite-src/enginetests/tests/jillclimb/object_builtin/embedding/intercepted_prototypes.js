/*---
description: jillclimb object_builtin::embedding::intercepted_prototypes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0,
  parent = {
    get x() {
      return 7;
    },
  },
  p = new Proxy(
    {},
    {
      getPrototypeOf() {
        calls++;
        return calls < 3 ? p : parent;
      },
    },
  );
let found = Object.prototype.isPrototypeOf.call(parent, p);
let get = Object.prototype.__lookupGetter__.call(p, "x");
checkEval(found && calls === 4
  && get === Object.getOwnPropertyDescriptor(parent, "x").get, "true");


;__ce.end(undefined);
