/*---
description: jint ArrayTests::ReverseAndFillReturnTheSameObjectAndHandleArrayLikes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1,2,3]; a.reverse() === a
;
var b = [1,2,3]; checkEval(b.fill(0) === b, "true");
var o = { length: 3, 0: 'a', 2: 'c' };
Array.prototype.reverse.call(o);
checkEval(o[0] + '|' + (1 in o) + '|' + o[2], "c|false|a");
var p = { length: 3, 0: 'a' };
Array.prototype.fill.call(p, 'z', 1);
checkEval(p[0] + p[1] + p[2], "azz");
var q = [1,2,3]; q.foo = 1; checkEval(q.reverse().join(','), "3,2,1");
var r = [1,2,3]; checkEval(r.copyWithin(0,1) === r, "true");
var s = { length: 5, 0: 'a', 1: 'b', 2: 'c', 3: 'd', 4: 'e' };
Array.prototype.copyWithin.call(s, 0, 3);
checkEval(s[0] + s[1] + s[2] + s[3] + s[4], "decde");
var u = { length: 3, 0: 'a', 2: 'a' };
checkEval(Array.prototype.lastIndexOf.call(u, 'a'), "2");

;__ce.end(undefined);
