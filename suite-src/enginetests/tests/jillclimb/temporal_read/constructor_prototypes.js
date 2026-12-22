/*---
description: jillclimb temporal_read::constructor_prototypes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function F() {}
const proto = {};
let reads = 0;
const target = new Proxy(F, {
  get(f, k) {
    if (k === "prototype") {
      reads++;
      return proto;
    }
    return f[k];
  },
});
const d = Reflect.construct(Temporal.PlainDate, [2024, 2, 29], target);
checkEval(reads === 1 && Object.getPrototypeOf(d) === proto
  && Temporal.PlainDate.from(d).day === 29, "true");


;__ce.end(undefined);
