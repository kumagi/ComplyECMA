/*---
description: jint BuiltInIteratorGetIteratorTests::AStringPrimitiveTakesTheNativeLaneAgainOnceTheBuiltInNextIsBack
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var P = Object.getPrototypeOf(''[Symbol.iterator]());
var nextDescriptor = Object.getOwnPropertyDescriptor(P, 'next');
;
P.next = function () { return { done: true }; };
;
Object.defineProperty(P, 'next', nextDescriptor);
;
delete P.next;
;
Object.defineProperty(P, 'next', nextDescriptor);
;
checkEval([...'ab'].join(), "a,b");

;__ce.end(undefined);
