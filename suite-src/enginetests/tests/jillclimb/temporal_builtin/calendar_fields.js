/*---
description: jillclimb temporal_builtin::calendar_fields
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Temporal.PlainDate(2019, 4, 30, "japanese");
const b = new Temporal.PlainDate(2019, 5, 1, "JAPANESE");
checkEval(a.era === "heisei" && a.eraYear === 31 && b.era === "reiwa" && b.eraYear === 1, "true");


;__ce.end(undefined);
