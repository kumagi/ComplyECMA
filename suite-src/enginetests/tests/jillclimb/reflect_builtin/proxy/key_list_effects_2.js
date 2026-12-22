/*---
description: jillclimb reflect_builtin::proxy::key_list_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sentinel = {}, caught;
let p = new Proxy(
  {},
  {
    ownKeys() {
      return {
        length: 3,
        0: "a",
        1: "a",
        get 2() {
          throw sentinel;
        },
      };
    },
  },
);
try {
  Reflect.ownKeys(p);
} catch (e) {
  caught = e;
}
checkEval(caught === sentinel && Reflect.ownKeys({ z: 1 })[0] === "z", "true");


;__ce.end(undefined);
