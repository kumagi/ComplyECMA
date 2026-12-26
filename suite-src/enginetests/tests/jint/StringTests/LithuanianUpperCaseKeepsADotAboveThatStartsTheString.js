/*---
description: jint StringTests::LithuanianUpperCaseKeepsADotAboveThatStartsTheString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'\u0307'.toLocaleUpperCase('lt')
;
checkEval('\u0307i\u0307'.toLocaleUpperCase('lt'), "̇I");

;__ce.end(undefined);
