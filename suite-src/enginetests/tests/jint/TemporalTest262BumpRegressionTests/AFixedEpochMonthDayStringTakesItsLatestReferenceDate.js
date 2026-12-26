/*---
description: jint TemporalTest262BumpRegressionTests::AFixedEpochMonthDayStringTakesItsLatestReferenceDate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.PlainMonthDay.from('1972-01-01[u-ca=coptic]').toString()
;
checkEval(Temporal.PlainDate.from('2024-12-31[u-ca=coptic]').toPlainMonthDay().toString(), "1972-12-31[u-ca=coptic]");

;__ce.end(undefined);
