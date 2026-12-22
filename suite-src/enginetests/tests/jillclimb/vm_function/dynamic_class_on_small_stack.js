/*---
description: jillclimb vm_function::dynamic_class_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let D = Function(`
  return class extends Object {
    k = 2;
    v = 3;
    constructor() { super(); }
    m() {
      const key = 1;
      super[key] = super.valueOf().v;
      super.answer = this[key];
    }
  };
`)();
let d = new D();
d.m();
let { k, ...rest } = d;
checkEval(k + rest.answer, "5");


;__ce.end(undefined);
