/*---
description: jint RelativeIndexConversionTests::SliceConvertsANonNegativeStartOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const start = { valueOf() { return ++n; } };
checkEval(JSON.stringify(['a', 'b', 'c', 'd'].slice(start)) + ' ' + n, "[\"b\",\"c\",\"d\"] 1");

;__ce.end(undefined);
