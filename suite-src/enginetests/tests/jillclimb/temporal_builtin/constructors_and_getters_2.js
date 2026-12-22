/*---
description: jillclimb temporal_builtin::constructors_and_getters_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = new Temporal.PlainTime(1, 2, 3, 4, 5, 6);
checkEval(t.hour === 1 && t.millisecond === 4 && t.microsecond === 5
  && t.nanosecond === 6, "true");


;__ce.end(undefined);
