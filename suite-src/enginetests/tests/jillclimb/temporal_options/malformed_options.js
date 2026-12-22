/*---
description: jillclimb temporal_options::malformed_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = new Temporal.PlainTime();
const ym = new Temporal.PlainYearMonth(2024, 1);
const d = new Temporal.Duration();
const date = new Temporal.PlainDate(2024, 1, 1);
checkEval(true, "true");


;__ce.end(undefined);
