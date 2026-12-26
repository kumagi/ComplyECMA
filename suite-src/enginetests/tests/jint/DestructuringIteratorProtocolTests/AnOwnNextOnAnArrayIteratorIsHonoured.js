/*---
description: jint DestructuringIteratorProtocolTests::AnOwnNextOnAnArrayIteratorIsHonoured
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var it = [1, 2, 3][Symbol.iterator]();
var original = Object.getPrototypeOf(it).next;
var calls = 0;
it.next = function () { calls++; return original.call(this); };
var out = Array.from(it);
out.join(',') + '|' + calls;
;
var it = [1, 2][Symbol.iterator]();
var original = Object.getPrototypeOf(it).next;
var calls = 0;
it.next = function () { calls++; return original.call(this); };
checkEval([...it].join(',') + '|' + calls, "1,2|3");

;__ce.end(undefined);
