/*---
description: jint IntlCalendarDefaultTests::AnExplicitRequestStillWins
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.DateTimeFormat('ar-SA-u-ca-gregory').resolvedOptions().calendar
;
checkEval(new Intl.DateTimeFormat('th-TH', { calendar: 'gregory' }).resolvedOptions().calendar, "gregory");
checkEval(new Intl.DateTimeFormat('en', { calendar: 'islamic-umalqura' }).resolvedOptions().calendar, "islamic-umalqura");

;__ce.end(undefined);
