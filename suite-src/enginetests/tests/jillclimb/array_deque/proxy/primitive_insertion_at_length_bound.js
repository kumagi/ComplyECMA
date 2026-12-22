/*---
description: jillclimb array_deque::proxy::primitive_insertion_at_length_bound
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const p = Number.prototype, n = 9007199254740991;
p.length = n;
Object.defineProperty(p, n - 1, {
  get() {
    throw 1;
  },
});
Object.defineProperty(p, n, {
  set(v) {
    throw 2;
  },
});
function rejected(f) {
  try {
    f.call(7, 9);
    return false;
  } catch (e) {
    return e instanceof TypeError;
  }
}
checkEval(rejected(Array.prototype.push) && rejected(Array.prototype.unshift)
  && Array.prototype.push.call(7) === n, "true");


;__ce.end(undefined);
