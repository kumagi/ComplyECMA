/*---
description: jint ArrayReadThroughHolesTests::ToSortedWithAComparatorNeverHandsItAHole
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seenUndefined = false;
var s = [2, , 1].toSorted(function (x, y) { if (x === undefined || y === undefined) seenUndefined = true; return x - y; });
checkEval(s.length + ":" + s[0] + s[1] + String(s[2]) + ":" + seenUndefined, "3:12undefined:false");

;__ce.end(undefined);
