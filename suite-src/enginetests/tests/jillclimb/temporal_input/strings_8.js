/*---
description: jillclimb temporal_input::strings_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainYearMonth.from("2024-02-29").equals(
  new Temporal.PlainYearMonth(2024, 2),
), "true");


;__ce.end(undefined);
