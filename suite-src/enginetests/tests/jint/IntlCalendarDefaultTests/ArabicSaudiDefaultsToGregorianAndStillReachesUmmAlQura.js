/*---
description: jint IntlCalendarDefaultTests::ArabicSaudiDefaultsToGregorianAndStillReachesUmmAlQura
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.DateTimeFormat('ar-SA').resolvedOptions().calendar
;
checkEval(new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura').resolvedOptions().calendar, "islamic-umalqura");
checkEval((function () {
    var d = new Date(Date.UTC(2026, 7, 27));
    var hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { year: 'numeric', timeZone: 'UTC' }).format(d);
    var gregorian = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'UTC' }).format(d);
    return hijri !== gregorian;
})(), "true");

;__ce.end(undefined);
