/*---
description: jillclimb activation_snapshot::suspended_private_eval_keys_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* define(n) {
  return class C {
    #x = 17;
    [yield eval("o => #x in o ? o.#x + ++n + arguments[0] : C")]() {}
  };
}
const one = define(3), two = define(7);
const f = one.next().value, g = two.next().value;
function pending(read) {
  try {
    read({});
    return false;
  } catch (e) {
    return e instanceof ReferenceError;
  }
}
checkEval(pending(f) && pending(g), "true");


;__ce.end(undefined);
