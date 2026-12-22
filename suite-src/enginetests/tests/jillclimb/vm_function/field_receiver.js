/*---
description: jillclimb vm_function::field_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = 0, saved, caught;
class C {
  x = (saved = this, ++seen);
  y = (Object.preventExtensions(this), ++seen);
  z = ++seen;
  constructor(p = ++seen) {}
}
try {
  new C();
} catch (e) {
  caught = e.name;
}
checkEval(caught === "TypeError" && seen === 2 && saved.x === 1 && !("y" in saved), "true");


;__ce.end(undefined);
