/*---
description: jillclimb temporal_builtin::constructors_and_getters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const d = new Temporal.PlainDate(2024, 2, 29);
checkEval(d.dayOfYear === 60 && d.inLeapYear && d.monthCode === "M02"
  && d.calendarId === "iso8601", "true");


;__ce.end(undefined);
