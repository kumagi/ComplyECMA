/*---
description: jint IntlTests::DateTimeFormatCanonicalizesItsUnicodeExtensionOptions
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.DateTimeFormat('en', { numberingSystem: 'LATN' }).resolvedOptions().numberingSystem
;
checkEval(new Intl.DateTimeFormat('en', { calendar: 'GREGORY' }).resolvedOptions().calendar, "gregory");

;__ce.end(undefined);
