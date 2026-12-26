/*---
description: jint StringToNumberPrecisionTests::ALeadingPlusIsAccepted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number('+1.5')
;
checkEval(parseFloat('+1.5'), "1.5");

;__ce.end(undefined);
