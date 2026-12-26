/*---
description: jint ReplacedIteratorNextTests::TheNativeLaneComesBackOnceTheBuiltInNextIsBack
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var P = Object.getPrototypeOf(new Set().values());
var original = P.next;
var originalDescriptor = Object.getOwnPropertyDescriptor(P, 'next');
function fresh() { return new Set([1, 2]).values(); }
;
fresh()
;
P.next = function () { return { done: true }; };
;
P.next = original;
;
Object.defineProperty(P, 'next', { get() { return original; } });
;
checkEval([...fresh()].join(), "1,2");
Object.defineProperty(P, 'next', originalDescriptor);
;
delete P.next;
;
Object.defineProperty(P, 'next', originalDescriptor);
;
checkEval([...fresh()].join(), "1,2");

;__ce.end(undefined);
