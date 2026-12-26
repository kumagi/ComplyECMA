/*---
description: jint StringTests::NormalizeAndLocaleCompareAcceptTheNoncharacterFFFE
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'\uFFFE'.normalize()
;
checkEval('e\u0301\uFFFEa\u0308'.normalize('NFC'), "é￾ä");
checkEval('\u00E9\uFFFE'.normalize('NFKD'), "é￾");
checkEval('\uFFFE'.localeCompare('\uFFFE'), "0");
checkEval('\u00F6\uFFFE'.localeCompare('o\u0308\uFFFE'), "0");

;__ce.end(undefined);
