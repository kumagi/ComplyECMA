/*---
description: jillclimb vm_generator::delegate_abrupt
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = { done: false }, seen = 0;
var it = {
  [Symbol.iterator]() {
    return this;
  },
  next() {
    return r;
  },
};
function* f() {
  try {
    return 10 + (yield* it);
  } finally {
    ++seen;
  }
}
var g = f(), a = g.next();
it.return = function(v) {
  if (this !== it) throw 77;
  if (v === 3) return r;
  return { value: v + 1, done: true };
};
it.throw = function(v) {
  return { value: v, done: true };
};
var b = g.return(3), c = g.throw(5), h = f();
h.next();
var d = h.return(8);
checkEval(a === r && b === r && c.done && c.value === 15 && d.done && d.value === 9
  && seen === 2, "true");


;__ce.end(undefined);
