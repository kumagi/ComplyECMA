/*---
description: jint ArrayTests::WithReadsTheLiveSourceWhenArgumentCoercionShrinksTheArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [0,1,2,3,4,5,6,7];
var r = a.with({ valueOf: function () { a.length = 4; return 1; } }, 'X');
r.length + '|' + r.join(',') + '|' + (5 in r) + '|' + String(r[5]) + '|' + a.length
;
var b = [0,1];
var s = b.with({ valueOf: function () { b.push(9, 9, 9); return 0; } }, 'Y');
checkEval(s.length + '|' + s.join(','), "2|Y,1");

;__ce.end(undefined);
