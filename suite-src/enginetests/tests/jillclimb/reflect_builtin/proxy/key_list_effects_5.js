/*---
description: jillclimb reflect_builtin::proxy::key_list_effects_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  t = new Proxy(
    { a: 1 },
    {
      isExtensible() {
        log += "e";
        return true;
      },
      ownKeys() {
        log += "k";
        return ["a"];
      },
      getOwnPropertyDescriptor() {
        log += "d";
        return { configurable: true };
      },
    },
  );
let p = new Proxy(t, {
  ownKeys() {
    log += "t";
    return ["x"];
  },
});
checkEval(Reflect.ownKeys(p)[0] === "x" && log === "tekd", "true");


;__ce.end(undefined);
