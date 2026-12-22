/*---
description: jillclimb reflect_builtin::proxy::observed_primitive_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 123890,
  seen,
  child = Object.create(new Proxy(
    {},
    {
      get(t, k, r) {
        seen = k;
        return r === child;
      },
    },
  ));
checkEval(Reflect.get(child, {
  toString() {
    return n;
  },
})
  && typeof seen === "string" && Number(seen) === n, "true");


;__ce.end(undefined);
