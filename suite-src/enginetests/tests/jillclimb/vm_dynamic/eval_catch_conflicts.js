/*---
description: jillclimb vm_dynamic::eval_catch_conflicts
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok;
{
  let x;
  try {
    throw 1;
  } catch (x) {
    try {
      eval("var y; var x=2");
    } catch (e) {
      ok = e instanceof SyntaxError && x === 1;
    }
  }
}
checkEval(ok && !("y" in globalThis), "true");


;__ce.end(undefined);
