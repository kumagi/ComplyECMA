/*---
description: jillclimb array_builtin::public::push_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [];
checkEval(a.push(42) === 1 && a.pop() === 42
  && a.push(7, 9) === 2 && a.reverse() === a && a.indexOf(7) === 1, "true");


;__ce.end(undefined);
