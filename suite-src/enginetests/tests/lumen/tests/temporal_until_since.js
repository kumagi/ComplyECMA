/*---
description: lumen tests::temporal_until_since
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.PlainDate.from('2021-01-01').until('2021-02-10').days
;
checkEval(Temporal.PlainDate.from('2020-01-01').until('2022-03-01',{largestUnit:'year'}).years, "2");
checkEval(Temporal.PlainDate.from('2021-02-10').since('2021-01-01').days, "40");
checkEval(Temporal.PlainTime.from('10:00').until('12:30').hours, "2");
checkEval(Temporal.PlainTime.from('10:00').until('12:30').minutes, "30");
checkEval(Temporal.Instant.fromEpochMilliseconds(0).until(Temporal.Instant.fromEpochMilliseconds(5000)).seconds, "5");

;__ce.end(undefined);
