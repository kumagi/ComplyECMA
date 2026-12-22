/*---
description: jillclimb temporal_builtin::coercions_and_errors_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try {
  new Temporal.Instant(0);
} catch (e) {
  thrown = e.name;
}
checkEval(thrown === "TypeError", "true");


;__ce.end(undefined);
