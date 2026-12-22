/*---
description: jillclimb temporal_builtin::coercions_and_errors_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try {
  new Temporal.PlainDate(1900, 2, 29);
} catch (e) {
  thrown = e.name;
}
checkEval(thrown === "RangeError", "true");


;__ce.end(undefined);
