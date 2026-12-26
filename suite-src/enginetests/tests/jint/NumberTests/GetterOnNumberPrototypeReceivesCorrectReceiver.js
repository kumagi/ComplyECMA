/*---
description: jint NumberTests::GetterOnNumberPrototypeReceivesCorrectReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(Number.prototype, 'gs', { get: function () { return typeof this; }, configurable: true });
;
Object.defineProperty(Number.prototype, 'gt', { get: function () { 'use strict'; return typeof this; }, configurable: true });
;
checkEval((7).gs, "object");
checkEval((7).gt, "number");

;__ce.end(undefined);
