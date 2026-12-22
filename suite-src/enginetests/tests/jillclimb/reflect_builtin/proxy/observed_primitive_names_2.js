/*---
description: jillclimb reflect_builtin::proxy::observed_primitive_names_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let key,
  p = new Proxy(
    {},
    {
      set(t, k, v, r) {
        key = k;
        return v === 2 && r === p;
      },
    },
  );
checkEval(Reflect.set(p, 176543, 2) && typeof key === "string" && Number(key) === 176543, "true");


;__ce.end(undefined);
