/*---
description: jint ArrayReadThroughHolesTests::ToSortedKeepsHolesAsUndefinedAtTheEnd
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var h = [3, , 1, undefined, 2];
var s = h.toSorted();
checkEval([s.length, 1 in s, 3 in s, 4 in s, s[3] === undefined, s[4] === undefined, s.slice(0, 3).join()].join("|"), "5|true|true|true|true|true|1,2,3");

;__ce.end(undefined);
