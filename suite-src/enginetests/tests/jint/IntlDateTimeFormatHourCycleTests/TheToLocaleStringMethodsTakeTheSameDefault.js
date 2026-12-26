/*---
description: jint IntlDateTimeFormatHourCycleTests::TheToLocaleStringMethodsTakeTheSameDefault
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(Date.UTC(2024, 0, 15, 15, 7)).toLocaleTimeString('en-GB', { timeZone: 'UTC' })
;
new Date(Date.UTC(2024, 0, 15, 15, 7)).toLocaleString('en-GB', { timeZone: 'UTC' })
;
new Date(Date.UTC(2024, 0, 15, 15, 7)).toLocaleTimeString('es-MX', { timeZone: 'UTC', hour: 'numeric', minute: 'numeric' })
;
checkEval(Temporal.PlainTime.from('15:07').toLocaleString('en-GB'), "15:07:00");

;__ce.end(undefined);
