/*---
description: jillclimb temporal_input::brands_and_ordering_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainYearMonth.compare(
  new Temporal.PlainYearMonth(2024, 2, "iso8601", 29),
  "2024-02",
) === 1, "true");


;__ce.end(undefined);
