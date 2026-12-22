/*---
description: jillclimb object_builtin::embedding::intercepted_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  p = new Proxy(
    {},
    {
      ownKeys() {
        return {
          length: 1,
          get 0() {
            n++;
            try {
              if (n < 32) Object.getOwnPropertyNames(p);
            } catch (e) {
              return "caught";
            }
            return "x";
          },
        };
      },
    },
  );
checkEval(Object.getOwnPropertyNames(p)[0] === "x" && n === 32, "true");


;__ce.end(undefined);
