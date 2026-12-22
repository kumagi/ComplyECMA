/*---
description: jillclimb object_builtin::embedding::intercepted_definitions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reason = {},
  seen,
  writes = 0,
  t = new Proxy(
    {},
    {
      defineProperty() {
        writes++;
        return true;
      },
    },
  );
let props = new Proxy(
  {
    first: { value: 1 },
    get last() {
      throw reason;
    },
  },
  {},
);
try {
  Object.defineProperties(t, props);
} catch (e) {
  seen = e;
}
checkEval(seen === reason && writes === 0, "true");


;__ce.end(undefined);
