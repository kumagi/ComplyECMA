/*---
description: jillclimb array_join::public::locales
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let e = {
  get toLocaleString() {
    return f;
  },
};
function f(a, b) {
  n = this === e && arguments.length === 2 ? a * b : 0;
  return null;
}
checkEval([e, null].toLocaleString(3, 4) === "null," && n === 12, "true");


;__ce.end(undefined);
