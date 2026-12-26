/*---
description: jint IntlCompactFormatTests::EveryNumberOfTheLocaleIsAbbreviatedAlike
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((1234567).toLocaleString('sv', { notation: 'compact' }), "1,2 mn");

;__ce.end(undefined);
