/*---
description: jillclimb temporal_ops::addition_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Duration.from("PT23H").add("PT2H").hours === 25, "true");


;__ce.end(undefined);
