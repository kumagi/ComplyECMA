/*---
description: jillclimb object_builtin::embedding::inherited_accessor_key_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let child = new Proxy(
  {},
  {
    getPrototypeOf() {
      return null;
    },
  },
);
checkEval(Object.prototype.__lookupGetter__.call(child, "x") === undefined, "true");


;__ce.end(undefined);
