/*---
description: jint StringTests::NormalizeNormalizesTheRunsAroundALoneSurrogate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'e\u0301\uD800a\u0308'.normalize('NFC')
;
checkEval('\u00E9\uDC00\u00E4'.normalize('NFD'), "é�ä");
checkEval('\uFB01\uD800'.normalize('NFKC'), "fi�");
checkEval('\uD834\uDD5E\uD800'.normalize('NFD'), "\ud834\udd57\ud834\udd65�");

;__ce.end(undefined);
