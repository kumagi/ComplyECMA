/*---
description: jillclimb vm_dynamic::eval_catch_conflicts_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok;
try {
  throw 1;
} catch (x) {
  {
    let x;
    try {
      eval("function x(){}");
    } catch (e) {
      ok = e instanceof SyntaxError;
    }
  }
}
checkEval(ok && !("x" in globalThis), "true");


;__ce.end(undefined);
