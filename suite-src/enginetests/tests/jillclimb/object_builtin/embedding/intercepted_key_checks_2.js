/*---
description: jillclimb object_builtin::embedding::intercepted_key_checks_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let caught,
  reads = 0,
  p = new Proxy(
    {},
    {
      ownKeys() {
        return {
          length: 2,
          0: 1,
          get 1() {
            reads++;
            return "x";
          },
        };
      },
    },
  );
try {
  Object.values(p);
} catch (e) {
  caught = e;
}
checkEval(caught instanceof TypeError && reads === 0, "true");


;__ce.end(undefined);
