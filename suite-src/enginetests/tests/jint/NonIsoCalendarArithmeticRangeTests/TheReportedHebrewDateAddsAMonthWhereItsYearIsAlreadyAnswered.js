/*---
description: jint NonIsoCalendarArithmeticRangeTests::TheReportedHebrewDateAddsAMonthWhereItsYearIsAlreadyAnswered
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainDate.from('1500-06-15').withCalendar('hebrew').year, "5260");

;__ce.end(undefined);
