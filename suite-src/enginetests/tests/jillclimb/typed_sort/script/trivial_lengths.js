/*---
description: jillclimb typed_sort::script::trivial_lengths
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function no() {
  throw 17;
}
var a = new Int8Array(0), b = a.toSorted(no), c = new Float16Array([-0]);
checkEval(a.sort(no) === a && b !== a && b.buffer !== a.buffer && b.length === 0
  && c.sort(no) === c && Object.is(c.toSorted(no)[0], -0), "true");


;__ce.end(undefined);
