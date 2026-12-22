/*---
description: jillclimb string_builtin::public::fuel_is_realm_local
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n;
try {
  n = "a".repeat(5000000).length;
} catch (e) {
  n = -1;
}
checkEval(n, "5000000");


;__ce.end(undefined);
