/*---
description: jillclimb vm_function::derived_abrupt_field
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0, log = "", seen, error;
class A {
  constructor() {
    calls++;
  }
}
class C extends A {
  x = (log += "x");
  y = (() => {
    log += "y";
    throw 23;
  })();
  z = (log += "z");
  constructor() {
    try {
      super();
    } catch (e) {
      if (e === 23) seen = this;
    }
    try {
      super();
    } catch (e) {
      error = e.name;
    }
  }
}
let c = new C();
checkEval(seen === c && calls === 2 && error === "ReferenceError" && log === "xy"
  && c.x === "x" && !("y" in c) && !("z" in c), "true");


;__ce.end(undefined);
