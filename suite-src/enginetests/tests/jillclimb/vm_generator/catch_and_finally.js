/*---
description: jillclimb vm_generator::catch_and_finally
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* f() {
  try {
    yield 1;
  } catch (e) {
    yield e;
  } finally {
    yield 3;
  }
  return -1;
}
var g = f();
g.next();
var a = g.throw(2), b = g.return(4), c = g.next(5);
checkEval(a.value === 2 && !a.done && b.value === 3 && !b.done && c.value === 4 && c.done, "true");


;__ce.end(undefined);
