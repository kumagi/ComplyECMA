/*---
description: jint NullCharacterPaddingTests::TheNumberStringsThatWereAlreadyRightKeepTheirValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number('12')
;
checkEval(Number('12.'), "12");
checkEval(Number('12.0'), "12");
checkEval(Number('-12'), "-12");
checkEval(Number('+12'), "12");
checkEval(Number('1e3'), "1000");
checkEval(Number('1.5'), "1.5");
checkEval(Number('  '), "0");
checkEval(Number(''), "0");

;__ce.end(undefined);
