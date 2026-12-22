/*---
description: jillclimb array_callback::public::dense_short_circuit
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const p = new Proxy([2, , 4], {
  has() {
    throw 1;
  },
  get(t, k) {
    trace += "g" + k;
    return t[k];
  },
});
function hole(x, i, a) {
  trace += "m" + i;
  return a === p && x === undefined;
}
const idx = Array.prototype.findLastIndex.call(p, hole);
const value = Array.prototype.find.call(p, hole);
checkEval(idx === 1 && value === undefined && trace === "glengthg2m2g1m1glengthg0m0g1m1", "true");


;__ce.end(undefined);
