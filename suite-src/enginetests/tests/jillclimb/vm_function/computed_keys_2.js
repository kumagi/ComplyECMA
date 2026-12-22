/*---
description: jillclimb vm_function::computed_keys_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(k) {
  return class {
    [k] = k;
  };
}
let A = make("a"), B = make("b");
let x = new A(), y = new B();
checkEval(x.a === "a" && x.b === undefined && y.b === "b" && y.a === undefined, "true");


;__ce.end(undefined);
