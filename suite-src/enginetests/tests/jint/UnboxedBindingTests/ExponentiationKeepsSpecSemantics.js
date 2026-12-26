/*---
description: jint UnboxedBindingTests::ExponentiationKeepsSpecSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var x = 1; x **= Infinity; return Number.isNaN(x); } checkEval(f(), "true");

;__ce.end(undefined);
