/*---
description: jillclimb temporal_options::differences_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const ym = new Temporal.PlainYearMonth(2001, 1);
const end = new Temporal.PlainYearMonth(2002, 2);
checkEval(ym.until(end).years === 1 && ym.until(end).months === 1
  && ym.since(end, { largestUnit: "months" }).months === -13, "true");


;__ce.end(undefined);
