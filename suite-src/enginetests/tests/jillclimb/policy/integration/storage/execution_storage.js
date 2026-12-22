/*---
description: jillclimb policy::integration::storage::execution_storage
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x = 11) {
  let a = [];
  for (let i = 0; i < 3; i++) { a[i] = () => i + x; }
  return a[1]() + a[2]();
}
checkEval(f() === 25, "true");


;__ce.end(undefined);
