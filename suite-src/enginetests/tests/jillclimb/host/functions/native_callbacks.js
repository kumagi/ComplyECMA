/*---
description: jillclimb host::functions::native_callbacks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let order = 0;
let sentinel = {};
const values = [1, 2, 3];
if (
  !values.some(v => {
    order = order * 10 + v;
    return v === 2;
  })
) throw 1;
try {
  values.every(v =>
    [3].some(w => {
      order = order * 10 + w;
      throw sentinel;
    })
  );
  throw 2;
} catch (x) {
  if (x !== sentinel) throw 3;
}
checkEval(order, "123");


;__ce.end(undefined);
