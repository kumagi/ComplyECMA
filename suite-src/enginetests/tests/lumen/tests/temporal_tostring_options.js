/*---
description: lumen tests::temporal_tostring_options
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.PlainTime(1,2,3,456).toString({smallestUnit:'minute'})
;
checkEval(new Temporal.PlainTime(1,2,3).toString({fractionalSecondDigits:2}), "01:02:03.00");
checkEval(new Temporal.PlainTime(1,2,3,456).toString({fractionalSecondDigits:3}), "01:02:03.456");
checkEval(new Temporal.PlainDate(2021,7,15).toString({calendarName:'always'}), "2021-07-15[u-ca=iso8601]");
checkEval(new Temporal.PlainDate(2021,7,15).toString(), "2021-07-15");

;__ce.end(undefined);
