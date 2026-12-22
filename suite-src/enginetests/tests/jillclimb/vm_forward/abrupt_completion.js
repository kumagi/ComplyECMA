/*---
description: jillclimb vm_forward::abrupt_completion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const reason = {};
let n = 0;
function f() {
  n = n + 10;
  throw reason;
}
const list = {
  length: 2,
  get 0() {
    throw reason;
  },
  get 1() {
    n = 100;
  },
};
try {
  f.apply(null, list);
} catch (e) {
  if (e === reason) n = n + 1;
}
try {
  f.apply(null, []);
} catch (e) {
  if (e === reason) n = n + 1;
}
checkEval(n, "12");


;__ce.end(undefined);
