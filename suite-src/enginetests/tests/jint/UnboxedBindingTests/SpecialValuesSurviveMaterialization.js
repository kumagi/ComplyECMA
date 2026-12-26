/*---
description: jint UnboxedBindingTests::SpecialValuesSurviveMaterialization
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var z = 0; z *= -1; return Object.is(z, -0); } f()
;
function f() { var n = 0; n /= 0; return Number.isNaN(n); } checkEval(f(), "true");
function f() { var x = 1; x /= 0; return x; } f()
;
function f() { var x = -1; x /= 0; return x; } f()
;
function f() { var x = -6; x %= 3; return Object.is(x, -0); } checkEval(f(), "true");

;__ce.end(undefined);
