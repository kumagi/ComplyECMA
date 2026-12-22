/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = { x: 1 },
  h = {
    defineProperty(t, k, d) {
      return k === "x" && d.value === 42 && Reflect.ownKeys(d).length === 1;
    },
  };
checkEval(Reflect.set(new Proxy(t, h), "x", 42) && t.x === 1, "true");


;__ce.end(undefined);
