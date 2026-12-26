/*---
description: jint SetSameValueZeroTests::MapAlreadyHandledNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Map([[NaN, 'v']]).delete(NaN)
;
var m = new Map([[NaN, 'v']]); m.delete(NaN); checkEval(m.size, "0");
checkEval(new Map([[NaN, 'v']]).get(NaN), "v");

;__ce.end(undefined);
