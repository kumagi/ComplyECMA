/*---
description: jint UnboxedBindingTests::RightHandSideRunsExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var calls = 0; function g() { calls++; return 2; } var s = 1; s += g(); return calls; } f()
;
function f() { var calls = 0; function g() { calls++; return 'x'; } var s = 1; s += g(); return s + '|' + calls; } checkEval(f(), "1x|1");

;__ce.end(undefined);
