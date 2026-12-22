/*---
description: jillclimb vm_function::construction_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 1;
class C {
  x = ++n;
  self = () => this;
  outer = () => n;
  newTarget = () => new.target;
  constructor(n = this.x + 10) {
    this.p = n;
    this.target = new.target;
  }
  y = this.x + 1;
}
let a = new C();
let b = new C(42);
checkEval(a.x === 2 && a.y === 3 && a.p === 12 && a.target === C
  && a.newTarget() === undefined
  && a.self() === a && b.self() === b && a.outer() === 3 && b.outer() === 3
  && b.p === 42, "true");


;__ce.end(undefined);
