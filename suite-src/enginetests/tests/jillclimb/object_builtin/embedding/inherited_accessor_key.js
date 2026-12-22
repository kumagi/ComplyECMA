/*---
description: jillclimb object_builtin::embedding::inherited_accessor_key
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  set = v => {},
  key = {
    toString() {
      log += "k";
      return "x";
    },
  };
let parent = new Proxy(
  {},
  {
    getOwnPropertyDescriptor(t, k) {
      log += k;
      return { set, configurable: true };
    },
  },
);
let child = new Proxy(
  {},
  {
    getPrototypeOf() {
      log += "p";
      return parent;
    },
  },
);
checkEval(Object.getOwnPropertyDescriptor(child, key) === undefined && log === "k"
  && Object.prototype.__lookupSetter__.call(child, key) === set
  && log === "kkpx", "true");


;__ce.end(undefined);
