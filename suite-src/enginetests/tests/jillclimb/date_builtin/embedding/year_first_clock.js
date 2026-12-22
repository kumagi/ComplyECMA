/*---
description: jillclimb date_builtin::embedding::year_first_clock
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const input = "1969-12-31 18:30:0.05-0530";
checkEval(Date.parse(input) === 50 && new Date(input).getTime() === 50
  && Date.parse("1970-01-01T00:00:00.05Z") === 50
  && Number.isNaN(Date.parse("1970-1-1T0:0")), "true");


;__ce.end(undefined);
