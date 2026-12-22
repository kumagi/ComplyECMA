/*---
description: jillclimb array_callback::public::intercepted_after_gap
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Array(1000003), marker = {};
a[999999] = 4;
let visits = 0, tail = "";
const next = new Proxy(
  {},
  {
    has(t, k) {
      tail += k;
      if (k === "1000001") throw marker;
      return false;
    },
  },
);
try {
  a.forEach(x => {
    visits += x;
    Object.setPrototypeOf(a, next);
  });
} catch (e) {
  if (e === marker) visits++;
}
checkEval(visits === 5 && tail === "10000001000001", "true");


;__ce.end(undefined);
