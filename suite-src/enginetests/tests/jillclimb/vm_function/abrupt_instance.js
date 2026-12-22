/*---
description: jillclimb vm_function::abrupt_instance
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, saved, caught = false;
class C {
  set x(v) {
    n = 100;
  }
  x = (saved = this, ++n);
  x = ++n;
  empty;
  y = missing;
  z = ++n;
  constructor(t = ++n) {}
}
try {
  new C();
} catch (e) {
  caught = e.name === "ReferenceError";
}
checkEval(caught && saved.x === 2 && ("empty" in saved) && !("y" in saved) && n === 2, "true");


;__ce.end(undefined);
