/*---
description: jint ArrayTests::FillRestoresLengthWhenArgumentCoercionShrinksTheArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [0,1,2,3,4,5,6,7];
a.fill(9, 0, { valueOf: function () { a.length = 4; return 8; } });
a.length + '|' + a.join(',') + '|' + (5 in a)
;
checkEval(8 in a, "false");
checkEval(Object.keys(a).join(','), "0,1,2,3,4,5,6,7");

;__ce.end(undefined);
