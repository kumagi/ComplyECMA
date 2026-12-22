/*---
description: jillclimb array_edit::mutations_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, a = [1, 2, 3];
Object.defineProperty(a, "1", { writable: false });
try {
  a.fill(0);
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  Array.prototype.reverse.call("ab");
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 2 && a[0] === 0 && a[1] === 2 && a[2] === 3, "true");


;__ce.end(undefined);
