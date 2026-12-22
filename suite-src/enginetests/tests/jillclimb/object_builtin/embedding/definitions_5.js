/*---
description: jillclimb object_builtin::embedding::definitions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let chars = Object.preventExtensions(new String("x"));
Object.defineProperties(chars, { 0: { value: "x" }, length: { value: 1 } });
let cause;
try {
  Object.defineProperties(chars, { 0: { value: "z" } });
} catch (e) {
  cause = e;
}
checkEval(cause instanceof TypeError && chars[0] === "x", "true");


;__ce.end(undefined);
