/*---
description: jillclimb object_builtin::embedding::property_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reason = {}, caught, dst = {};
try {
  Object.assign(
    dst,
    {
      a: 1,
      get x() {
        throw reason;
      },
    },
    { y: 2 },
  );
} catch (e) {
  caught = e;
}
checkEval(caught === reason && Object.keys(dst).length === 1 && dst.a === 1
  && Object.values({ z: 3 })[0] === 3, "true");


;__ce.end(undefined);
