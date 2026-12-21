/*---
description: lumen tests::temporal_round_string
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.Duration.from({hours:2,minutes:30}).round('hour').toString()
;
checkEval(Temporal.Duration.from({hours:2,minutes:30}).total('minute'), "150");
checkEval(new Temporal.PlainTime(3,30,0).round('hour').toString(), "04:00:00");
checkEval(Temporal.Duration.from({minutes:90}).round('hours').toString(), "PT2H");
checkEval(new Temporal.PlainTime(3,30).round({smallestUnit:'hour'}).toString(), "04:00:00");

;__ce.end(undefined);
