/*---
description: jint UnboxedBindingTests::AllCompoundOperatorsWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var x = 10; x -= 3; return x; } f()
;
function f() { var x = 5; x *= 0.5; return x; } checkEval(f(), "2.5");
function f() { var x = 5; x /= 2; return x; } checkEval(f(), "2.5");

;__ce.end(undefined);
