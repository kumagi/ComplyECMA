/*---
description: jillclimb enumerate::embedding::failed_traps_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reason = {},
  caught,
  n = 0,
  p = new Proxy(
    { x: 1, y: 2 },
    {
      getOwnPropertyDescriptor(t, k) {
        if (k === "y") throw reason;
        return { configurable: true, enumerable: false };
      },
    },
  );
try {
  for (let key in p) throw 1;
} catch (e) {
  caught = e;
}
for (let key in new Proxy({ z: 3 }, {})) n++;
checkEval(caught === reason && n === 1, "true");


;__ce.end(undefined);
