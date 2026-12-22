/*---
description: jillclimb lower_binding::inherited_global_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", own = 10;
Object.setPrototypeOf(
  globalThis,
  new Proxy(
    {},
    {
      has(t, key) {
        return key === "viaProxy" || key === "own";
      },
      get(t, key, receiver) {
        if (key !== "viaProxy" || receiver !== globalThis) throw 0;
        log += "g";
        return 5;
      },
      set(t, key, value, receiver) {
        if (receiver !== globalThis) throw 0;
        log += key + value;
        return true;
      },
    },
  ),
);
viaProxy += 2;
missing = 3;
checkEval(own === 10 && typeof unknown === "undefined" && log === "gviaProxy7missing3", "true");


;__ce.end(undefined);
