/*---
description: jillclimb temporal_ops::addition_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainTime.from("23:59:59.999999999").add("P2YT0.000000001S").equals(
  "00:00",
), "true");


;__ce.end(undefined);
