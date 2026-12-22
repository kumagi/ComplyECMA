/*---
description: jillclimb typed_transform::nested_filters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1, 2]), n = 110;
function f(x, i) {
  if (i === 0 || !n) return true;
  n--;
  return a.filter(f)[0] === 1;
}
checkEval(a.filter(f)[1] === 2 && n === 0, "true");


;__ce.end(undefined);
