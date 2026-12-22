/*---
description: jillclimb array_sort::public::single_element
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const p = new Proxy(
  { length: 1, 0: 5 },
  {
    has() {
      trace += "h";
      return true;
    },
    get(t, k) {
      trace += k;
      return t[k];
    },
    set(t, k, v) {
      trace += "s" + k + v;
      return true;
    },
  },
);
Array.prototype.sort.call(p, () => {
  throw 1;
});
checkEval(trace === "lengthh0s05", "true");


;__ce.end(undefined);
