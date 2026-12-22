/*---
description: jillclimb vm_function::static_super
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A {
  static get v() {
    return this.n;
  }
  static set v(n) {
    this.n = n;
  }
}
class C extends A {
  static n = 40;
  static #p = super.v;
  static x = () => super.v;
  static {
    super.v += 1;
    this.y = () => super.v;
    this.p = this.#p;
  }
}
let before = C.x() === 41 && C.y() === 41;
Object.setPrototypeOf(C, {
  get v() {
    return this.n + 1;
  },
});
checkEval(before && C.p === 40 && C.x() === 42 && C.y() === 42 && A.n === undefined, "true");


;__ce.end(undefined);
