/*---
description: jillclimb array_join::public::join_conversion_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const separator = {
  toString() {
    ++calls;
    return Symbol();
  },
};
function rejects(method, receiver) {
  if (typeof method !== "function") return false;
  try {
    method.call(receiver, separator);
  } catch (e) {
    return e instanceof TypeError;
  }
  return false;
}
checkEval(rejects(Array.prototype.join, null)
  && rejects(Uint8Array.prototype.join, 1) && calls === 0
  && rejects(Array.prototype.join, []) && calls === 1, "true");


;__ce.end(undefined);
