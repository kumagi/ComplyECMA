/*---
description: jint ArrayReadThroughHolesTests::ToSortedOnAnArrayLikeWithHolesReadsLengthOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var count = 0;
var o = { 0: 3, 2: 2, get length() { count++; return 3; } };
var s = Array.prototype.toSorted.call(o);
checkEval(s.length + ":" + s[0] + s[1] + String(s[2]) + ":" + (2 in s) + ":" + count, "3:23undefined:true:1");

;__ce.end(undefined);
