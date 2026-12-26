/*---
description: jint ArrayReadThroughHolesTests::ToSortedReadsLengthOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var count = 0;
var o = { 0: 3, 1: 1, 2: 2, get length() { count++; return 3; } };
var s = Array.prototype.toSorted.call(o);
checkEval(s.join() + ":" + count, "1,2,3:1");

;__ce.end(undefined);
