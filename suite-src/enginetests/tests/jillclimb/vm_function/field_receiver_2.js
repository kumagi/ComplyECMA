/*---
description: jillclimb vm_function::field_receiver_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let saved;
class C {
  x = (saved = this, 17);
  constructor(p = this.x) {
    return { y: p };
  }
}
let other = new C();
checkEval(saved.x === 17 && other.y === 17 && !("x" in other), "true");


;__ce.end(undefined);
