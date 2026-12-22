/*---
description: jillclimb vm_function::nested_private_scopes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Outer {
  #x = 12;
  capture() {
    return class {
      read = o => o.#x;
    };
  }
  shadow() {
    return class {
      [#x in this ? "outer" : "inner"] = 1;
      #x = 23;
      read() {
        return this.#x;
      }
    };
  }
}
let o = new Outer(), A = o.capture(), B = o.shadow(), b = new B();
checkEval((new A()).read(o) === 12 && b.inner === 1 && b.read() === 23, "true");


;__ce.end(undefined);
