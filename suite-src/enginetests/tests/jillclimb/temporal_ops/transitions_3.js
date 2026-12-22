/*---
description: jillclimb temporal_ops::transitions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = Temporal.ZonedDateTime.from("2024-11-03T01:00-05:00[US/Eastern]");
checkEval(t.subtract("PT0S").equals(t) && t.subtract("PT1H").offset === "-04:00", "true");


;__ce.end(undefined);
