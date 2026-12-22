/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  inner = new Proxy(
    {},
    {
      getOwnPropertyDescriptor() {
        log += "d";
      },
      isExtensible() {
        log += "e";
        return true;
      },
    },
  );
let outer = new Proxy(inner, {
  getOwnPropertyDescriptor() {
    log += "t";
    return {
      configurable: true,
      get value() {
        log += "v";
        return 1;
      },
    };
  },
});
checkEval(Reflect.getOwnPropertyDescriptor(outer, "x").value === 1 && log === "tdev", "true");


;__ce.end(undefined);
