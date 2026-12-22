/*---
description: jillclimb temporal_compare::identical
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cmp = Temporal.Duration.compare;
const d = new Temporal.Duration(0, 1), stop = {};
Object.defineProperty(d, "months", {
  get() {
    throw 1;
  },
});
let a, b, c, e;
try {
  cmp(d, d, 5);
} catch (err) {
  a = err instanceof TypeError;
}
try {
  cmp(d, d, {
    get relativeTo() {
      throw stop;
    },
  });
} catch (err) {
  b = err === stop;
}
try {
  cmp(d, d, { relativeTo: "bad" });
} catch (err) {
  c = err instanceof RangeError;
}
try {
  cmp(d, "P30D");
} catch (err) {
  e = err instanceof RangeError;
}
checkEval(a && b && c && e && cmp(d, "P1M") === 0, "true");


;__ce.end(undefined);
