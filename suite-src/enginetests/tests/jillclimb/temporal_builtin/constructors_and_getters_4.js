/*---
description: jillclimb temporal_builtin::constructors_and_getters_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const ym = new Temporal.PlainYearMonth(0, 2, "gregory");
checkEval(ym.era === "bce" && ym.eraYear === 1 && ym.daysInMonth === 29, "true");


;__ce.end(undefined);
