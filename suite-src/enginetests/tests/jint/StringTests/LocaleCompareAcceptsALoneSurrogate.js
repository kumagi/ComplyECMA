/*---
description: jint StringTests::LocaleCompareAcceptsALoneSurrogate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'\uD800'.localeCompare('\uD800')
;
checkEval(typeof 'a\uD800'.localeCompare('a'), "number");
checkEval(typeof new Intl.Collator('en').compare('\uDC00', 'a'), "number");
checkEval(['b', '\uD800', 'a'].sort(new Intl.Collator('en').compare).length, "3");
checkEval('\u00F6\uD800'.localeCompare('o\u0308\uD800'), "0");

;__ce.end(undefined);
