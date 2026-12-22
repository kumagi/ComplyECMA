/*---
description: jillclimb reflect_builtin::proxy::key_list_effects_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  list = new Proxy(
    {},
    {
      get(t, k) {
        log += k;
        return k === "length" ? 2 : k;
      },
    },
  );
let keys = Reflect.ownKeys(new Proxy(
  {},
  {
    ownKeys() {
      return list;
    },
  },
));
checkEval(keys.length === 2 && keys[1] === "1" && log === "length01", "true");


;__ce.end(undefined);
