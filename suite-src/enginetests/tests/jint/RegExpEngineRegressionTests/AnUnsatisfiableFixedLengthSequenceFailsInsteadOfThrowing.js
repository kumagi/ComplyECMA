/*---
description: jint RegExpEngineRegressionTests::AnUnsatisfiableFixedLengthSequenceFailsInsteadOfThrowing
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
''.match(/.{2147483647}11/)
;
checkEval(/x{2147483647,2147483648}x/.test('1'), "false");

;__ce.end(undefined);
