/*---
description: jillclimb iterator_builtin::nested_predicate
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  return [n].values().some(v => v === 0 || f(v - 1));
}
checkEval(f(64), "true");


;__ce.end(undefined);
