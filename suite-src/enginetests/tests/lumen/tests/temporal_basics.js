/*---
description: lumen tests::temporal_basics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Temporal
;
checkEval(new Temporal.PlainDate(2024,2,29).toString(), "2024-02-29");
checkEval(Temporal.PlainDate.from('2021-07-15').month, "7");
checkEval(new Temporal.PlainDate(2024,1,1).dayOfWeek, "1");
checkEval(new Temporal.PlainDate(2024,2,1).daysInMonth, "29");
checkEval(new Temporal.PlainDate(2023,2,1).inLeapYear, "false");
checkEval(new Temporal.PlainDate(2021,1,1).add({days:40}).toString(), "2021-02-10");
checkEval(new Temporal.PlainDate(2021,3,31).add({months:1}).toString(), "2021-04-30");
checkEval(Temporal.PlainDate.compare('2020-01-01','2021-01-01'), "-1");
checkEval(new Temporal.PlainTime(13,5).toString(), "13:05:00");
checkEval(Temporal.Duration.from('P1Y2M3DT4H5M6S').toString(), "P1Y2M3DT4H5M6S");
checkEval(Temporal.Duration.from({hours:1}).negated().hours, "-1");
checkEval(new Temporal.PlainDateTime(2021,7,15,10,30).toString(), "2021-07-15T10:30:00");
checkEval(Temporal.PlainYearMonth.from('2021-07').toString(), "2021-07");
checkEval(Temporal.Instant.fromEpochMilliseconds(0).epochNanoseconds, "0");

;__ce.end(undefined);
