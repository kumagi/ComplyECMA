/*---
description: jillclimb vm_generator::resume_across_programs
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* f(a) {
  yield () => a;
  a += yield 3;
  return a;
}
var g = f(10), h = g, read = g.next().value;
checkEval(read(), "10");


;__ce.end(undefined);
