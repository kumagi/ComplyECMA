/*---
description: jillclimb typed_visit::small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1]);
var n = 220;
function f() {
  return !n || (--n >= 0 && a.every(f));
}
checkEval(a.every(f) && n === 0, "true");


;__ce.end(undefined);
