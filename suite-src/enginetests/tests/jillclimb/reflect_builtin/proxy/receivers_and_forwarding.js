/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = Symbol(),
  t = {},
  h = {
    get(a, k, r) {
      return this === h && a === t && k === s && r === 5;
    },
  };
checkEval(Reflect.get(Object.create(new Proxy(t, h)), s, 5), "true");


;__ce.end(undefined);
