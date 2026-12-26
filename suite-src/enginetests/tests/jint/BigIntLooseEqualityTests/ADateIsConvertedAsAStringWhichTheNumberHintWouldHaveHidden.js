/*---
description: jint BigIntLooseEqualityTests::ADateIsConvertedAsAStringWhichTheNumberHintWouldHaveHidden
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([0n == new Date(0), new Date(0) == 0n, 0 == new Date(0)].join(' '), "false false false");

;__ce.end(undefined);
