/*---
description: jint RelationalComparisonTests::NonNumberOperandsStillTakeTheGenericPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
var o = { valueOf: function () { calls++; return 4; } };
var s = { a: '10', b: '9' };
checkEval([s.a < s.b, s.a > 9, o < 5, o >= 4, 3 <= o, calls].join(','), "true,true,true,true,true,3");

;__ce.end(undefined);
