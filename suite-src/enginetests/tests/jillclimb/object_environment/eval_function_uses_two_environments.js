/*---
description: jillclimb object_environment::eval_function_uses_two_environments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let o = {
    n: 2,
    get [Symbol.unscopables]() {
      throw 17;
    },
  };
  with (o) eval("function n(){return n}");
  delete o[Symbol.unscopables];
  return typeof n === "function" && n() === 2 && o.n === 2;
}
checkEval(f(), "true");


;__ce.end(undefined);
