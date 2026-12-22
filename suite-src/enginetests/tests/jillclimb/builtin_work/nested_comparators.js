/*---
description: jillclimb builtin_work::nested_comparators
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  const a = [2, 1];
  a.sort((x, y) => n > 0 ? (x - y) * f(n - 1) : x - y);
  return a[0];
}
checkEval(f(120), "1");


;__ce.end(undefined);
