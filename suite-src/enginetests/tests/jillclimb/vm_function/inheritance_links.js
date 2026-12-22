/*---
description: jillclimb vm_function::inheritance_links
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A {}
class B extends A {
  static ok = Object.getPrototypeOf(this) === A
    && Object.getPrototypeOf(this.prototype) === A.prototype
    && this.prototype.constructor === this;
}
const N = class extends null {
  constructor() {
    return {};
  }
};
let k = Symbol("sym"),
  holder = {
    [k]: class extends B {
      static first = this.name;
    },
  };
let c = Object.getOwnPropertyDescriptor(B, "prototype");
checkEval(B.ok && !c.writable && !c.enumerable && !c.configurable
  && Object.getPrototypeOf(N) === Function.prototype
  && Object.getPrototypeOf(N.prototype) === null && N.name === "N"
  && holder[k].first === "[sym]" && Object.getPrototypeOf(holder[k]) === B, "true");


;__ce.end(undefined);
