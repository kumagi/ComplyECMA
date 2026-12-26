/*---
description: jint NumericLiteralPrecisionTests::AFractionalLiteralReadsTheSameThroughEveryReader
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys({ 28643790.0509245228: 1 })[0]
;
checkEval((function () { var a = 0; a += 28643790.0509245228; return a.toString(); })(), "28643790.05092452");

;__ce.end(undefined);
