/*---
description: jillclimb array_join::public::to_string_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [2];
a.join = null;
Object.prototype.toString = function() {
  return "wrong";
};
a[Symbol.toStringTag] = "Special";
checkEval(a.toString() === "[object Special]", "true");


;__ce.end(undefined);
