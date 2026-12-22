/*---
description: jillclimb reflect_builtin::proxy::changed_during_definition
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {},
  log = "",
  k = {
    toString() {
      log += "k";
      return 324179;
    },
  };
let d = {
  get value() {
    log += "v";
    t[324179] = 1;
    Object.preventExtensions(t);
    return 2;
  },
};
checkEval(Object.defineProperty(t, k, d) === t && log === "kv" && t[324179] === 2
  && Reflect.getOwnPropertyDescriptor(t, 324179).writable, "true");


;__ce.end(undefined);
