/*---
description: jillclimb object_builtin::embedding::numeric_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen,
  fn = () => 1,
  p = new Proxy(
    {},
    {
      getOwnPropertyDescriptor(t, k) {
        seen = k;
        return { configurable: true, get: fn };
      },
    },
  );
let child = Object.create(p);
checkEval(!Object.hasOwn(child, 523901) && child.__lookupGetter__(523901) === fn
  && typeof seen === "string" && Number(seen) === 523901, "true");


;__ce.end(undefined);
