/*---
description: jint SetSameValueZeroTests::ForEachDoesNotRevisitEntriesWhenNaNIsVisitedAndAnEarlierEntryIsDeleted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, NaN, 2]);
var v = [];
s.forEach(function (x) { v.push(x); if (Number.isNaN(x)) s.delete(1); });
v.join(',')
;
var s2 = new Set([1, NaN, 2]);
var v2 = [];
s2.forEach(function (x) { v2.push(x); if (x === 1) s2.delete(NaN); });
checkEval(v2.join(','), "1,2");

;__ce.end(undefined);
