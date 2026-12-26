/*---
description: jint RegExpDefaultExecTests::AnAccessorIsNeverTheDefaultAndIsNotCalledByTheCheck
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var orig = RegExp.prototype.exec, getterCalls = 0;
Object.defineProperty(RegExp.prototype, 'exec', { configurable: true, get: function() { getterCalls++; return orig; } });
;
checkEval(getterCalls, "0");

;__ce.end(undefined);
