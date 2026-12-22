/*---
description: jillclimb vm_forward::spread_abrupt
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const bad = {};
let n = 0;
bad[Symbol.iterator] = function() {
  ++n;
  throw bad;
};
const missing = null;
missing?.(...bad);
try {
  missing(...bad, ++n);
} catch (e) {
  if (e !== bad) throw 1;
}
try {
  new missing(...bad);
} catch (e) {
  if (e !== bad) throw 2;
}
const f = x => {
  throw x;
};
try {
  f(...[bad]);
} catch (e) {
  if (e === bad) ++n;
}
checkEval(n, "3");


;__ce.end(undefined);
