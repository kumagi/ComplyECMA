/*---
description: jint ExecutionConstraintTests::PadStartAndPadEndProduceCorrectResults
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'5'.padStart(3, '0')
;
checkEval('5'.padEnd(3, '0'), "500");
checkEval('ab'.padStart(1), "ab");
checkEval('x'.padStart(5), "    x");
checkEval('x'.padEnd(5), "x    ");
checkEval('x'.padEnd(5, ''), "x");
checkEval('abc'.padStart(10, '123'), "1231231abc");
checkEval('abc'.padEnd(10, '123'), "abc1231231");

;__ce.end(undefined);
