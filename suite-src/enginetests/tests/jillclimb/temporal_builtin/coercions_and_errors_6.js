/*---
description: jillclimb temporal_builtin::coercions_and_errors_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try {
  new Temporal.Duration(1, -2);
} catch (e) {
  thrown = e.name;
}
checkEval(thrown === "RangeError", "true");


;__ce.end(undefined);
