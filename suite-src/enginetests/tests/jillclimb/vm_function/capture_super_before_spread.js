/*---
description: jillclimb vm_function::capture_super_before_spread
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A {
  constructor() {
    this.v = 1;
  }
}
class B {
  constructor() {
    this.v = 2;
  }
}
class D extends A {
  constructor() {
    super(...[Object.setPrototypeOf(D, B)]);
  }
}
checkEval(new D().v === 1 && new D().v === 2, "true");


;__ce.end(undefined);
