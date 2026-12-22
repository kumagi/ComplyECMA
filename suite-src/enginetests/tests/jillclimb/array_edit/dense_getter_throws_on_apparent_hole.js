/*---
description: jillclimb array_edit::dense_getter_throws_on_apparent_hole
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {}, n = 0, h = 0;
let p = new Proxy(
  { length: 2 },
  {
    has() {
      h++;
      return false;
    },
    get(o, k) {
      if (k === "1") throw t;
      return o[k];
    },
  },
);
try {
  Array.prototype.toReversed.call(p);
} catch (e) {
  if (e === t) n++;
}
try {
  Array.prototype.with.call(p, 0, 8);
} catch (e) {
  if (e === t) n++;
}
checkEval(n === 2 && h === 0, "true");


;__ce.end(undefined);
