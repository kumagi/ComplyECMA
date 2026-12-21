/*---
description: lumen tests::temporal_duration_round_relative
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.Duration.from({years:1}).round({largestUnit:'month', relativeTo:'2021-01-01'}).months
;
checkEval(Temporal.Duration.from({months:13}).round({largestUnit:'year', relativeTo:'2021-01-01'}).years, "1");
checkEval(Temporal.Duration.from({days:40}).round({largestUnit:'month', relativeTo:'2021-01-01'}).months, "1");

;__ce.end(undefined);
