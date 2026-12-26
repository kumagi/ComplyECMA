/*---
description: jint IntlDateTimeFormatCalendarTests::ARepublicOfChinaYearBefore1912IsInTheEraBeforeIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.DateTimeFormat('en-u-ca-roc', { era: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(1900, 0, 1)), "12 B.R.O.C.");

;__ce.end(undefined);
