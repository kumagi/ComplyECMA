/*---
description: jint IntlTests::LocaleWithCalendarOption
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.Locale('en-US', { calendar: 'gregory' }).calendar, "gregory");

;__ce.end(undefined);
