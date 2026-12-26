/*---
description: jint IntlTests::LocaleWithHourCycleOption
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.Locale('en-US', { hourCycle: 'h12' }).hourCycle, "h12");

;__ce.end(undefined);
