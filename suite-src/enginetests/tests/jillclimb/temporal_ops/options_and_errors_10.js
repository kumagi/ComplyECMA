/*---
description: jillclimb temporal_ops::options_and_errors_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Duration.from("PT1H").add("PT1H", null).hours === 2, "true");


;__ce.end(undefined);
