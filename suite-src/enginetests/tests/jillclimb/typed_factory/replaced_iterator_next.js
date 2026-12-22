/*---
description: jillclimb typed_factory::replaced_iterator_next
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = Uint8Array.of(3, 5), p = Object.getPrototypeOf(a.values());
let next = p.next, count = 0;
p.next = function() {
  if (++count === 1) {
    p.next = null;
    a[1] = 9;
  }
  return next.call(this);
};
let copy = new Int16Array(a), collected = Int16Array.from(a);
p.next = next;
checkEval(count === 3 && copy[0] === 3 && copy[1] === 5
  && collected.length === 2 && collected[0] === 3 && collected[1] === 9, "true");


;__ce.end(undefined);
