/*---
description: jillclimb temporal_input::strings_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.ZonedDateTime.from("1900-01-01T00:00+00:09[Europe/Paris]").offset
  === "+00:09:21", "true");


;__ce.end(undefined);
