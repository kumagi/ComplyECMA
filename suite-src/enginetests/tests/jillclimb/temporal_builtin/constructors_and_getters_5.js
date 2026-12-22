/*---
description: jillclimb temporal_builtin::constructors_and_getters_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const md = new Temporal.PlainMonthDay(2, 29);
checkEval(md.monthCode === "M02" && md.day === 29, "true");


;__ce.end(undefined);
