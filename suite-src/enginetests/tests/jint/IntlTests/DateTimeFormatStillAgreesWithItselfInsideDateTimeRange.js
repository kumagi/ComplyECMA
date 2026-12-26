/*---
description: jint IntlTests::DateTimeFormatStillAgreesWithItselfInsideDateTimeRange
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.DateTimeFormat('en-US', { timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 2, 15)))
;
checkEval(new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', dateStyle: 'full' }).format(new Date(Date.UTC(2024, 2, 15))), "Friday, March 15, 2024");

;__ce.end(undefined);
