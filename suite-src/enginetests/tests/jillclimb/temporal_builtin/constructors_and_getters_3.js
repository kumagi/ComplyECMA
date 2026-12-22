/*---
description: jillclimb temporal_builtin::constructors_and_getters_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dt = new Temporal.PlainDateTime(2021, 1, 1, 23);
checkEval(dt.weekOfYear === 53 && dt.yearOfWeek === 2020 && dt.hour === 23, "true");


;__ce.end(undefined);
