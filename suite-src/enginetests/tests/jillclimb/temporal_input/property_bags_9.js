/*---
description: jillclimb temporal_input::property_bags_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const fold = Temporal.ZonedDateTime.from("2024-11-03T01:00-05:00[US/Eastern]");
checkEval(fold.with({ minute: 15 }).offset === "-05:00"
  && fold.withPlainTime("01:15").offset === "-04:00", "true");


;__ce.end(undefined);
