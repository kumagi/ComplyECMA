/*---
description: jint ObjectInstanceTests::RedefiningZeroAsNegativeZeroIsAChangeOfValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var fixed = {};
Object.defineProperty(fixed, 'x', { value: 0, writable: false, enumerable: true, configurable: false });
var open = {};
Object.defineProperty(open, 'x', { value: 0, writable: true, enumerable: true, configurable: true });
;
checkEval(Reflect.defineProperty(fixed, 'x', { value: -0, writable: false, enumerable: true, configurable: false }), "false");
checkEval(Object.is(fixed.x, 0), "true");
checkEval(Reflect.defineProperty(open, 'x', { value: -0, writable: true, enumerable: true, configurable: true }), "true");
checkEval(Object.is(open.x, -0), "true");

;__ce.end(undefined);
