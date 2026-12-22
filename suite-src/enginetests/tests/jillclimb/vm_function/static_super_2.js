/*---
description: jillclimb vm_function::static_super_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A {
  static get v() {
    return this.n;
  }
}
class B extends A {
  static n = 3;
  static x = eval("super.v");
  static {
    this.y = eval("super.v");
  }
}
checkEval(B.x === 3 && B.y === 3, "true");


;__ce.end(undefined);
