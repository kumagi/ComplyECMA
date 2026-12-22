/*---
description: jillclimb array_sort::public::dense_copy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const p = new Proxy([5, , 9], {
  has() {
    throw 1;
  },
  set() {
    throw 2;
  },
  get(t, k, r) {
    if (r !== p) throw 3;
    trace += k;
    if (k === "0") t[2] = 1;
    return t[k];
  },
});
const a = Array.prototype.toSorted.call(p);
checkEval(trace === "length012" && a[0] === 1 && a[1] === 5 && a[2] === undefined
  && (2 in a), "true");


;__ce.end(undefined);
