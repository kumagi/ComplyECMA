/*---
description: jint UnboxedBindingTests::UpdateExpressionsWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var i = 0; i++; i++; ++i; return i; } f()
;
function f() { var i = 0; i--; i--; --i; return i; } f()
;
function f() { var i = -0.5; i++; return i; } checkEval(f(), "0.5");

;__ce.end(undefined);
