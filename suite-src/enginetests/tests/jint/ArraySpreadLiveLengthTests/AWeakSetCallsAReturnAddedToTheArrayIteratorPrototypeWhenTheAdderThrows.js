/*---
description: jint ArraySpreadLiveLengthTests::AWeakSetCallsAReturnAddedToTheArrayIteratorPrototypeWhenTheAdderThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var closed = 0;
Object.getPrototypeOf([][Symbol.iterator]()).return = function () { closed++; return {}; };
try { new WeakSet([{}, 1]); } catch (e) { }
checkEval(closed, "1");

;__ce.end(undefined);
