/*---
description: jillclimb object_builtin::embedding::intercepted_key_checks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let why = {},
  caught,
  p = new Proxy(
    {},
    {
      ownKeys() {
        return {
          length: 3,
          0: "a",
          1: "a",
          get 2() {
            throw why;
          },
        };
      },
    },
  );
try {
  Object.keys(p);
} catch (e) {
  caught = e;
}
checkEval(caught === why, "true");


;__ce.end(undefined);
