/*---
description: jint NumberTests::NonDecimalInt32BoundaryDoesNotOverflow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number('0x80000000')
;
checkEval(Number('0o20000000000'), "2147483648");
checkEval(Number('0b10000000000000000000000000000000'), "2147483648");
checkEval(Number('0X80000000'), "2147483648");
checkEval(Number('0O20000000000'), "2147483648");
checkEval(Number('0B10000000000000000000000000000000'), "2147483648");

;__ce.end(undefined);
