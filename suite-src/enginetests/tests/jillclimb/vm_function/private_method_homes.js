/*---
description: jillclimb vm_function::private_method_homes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen;
class A {
  get v() {
    return this.n;
  }
  static get v() {
    return this.n;
  }
}
class C extends A {
  static n = 42;
  n = 17;
  [(seen = o => #s in o, "p")]() {}
  static ok = seen(this) && this.#s() === 42;
  static #s() {
    return super.v;
  }
  #m() {
    return super.v;
  }
  *#g() {
    yield this.#m();
  }
  value() {
    return this.#g().next().value;
  }
}
class D extends C {}
let d = new D();
checkEval(C.ok && !seen(D) && !seen(d) && d.value() === 17, "true");


;__ce.end(undefined);
