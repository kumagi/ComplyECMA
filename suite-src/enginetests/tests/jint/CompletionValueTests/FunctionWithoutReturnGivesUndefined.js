/*---
description: jint CompletionValueTests::FunctionWithoutReturnGivesUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { 1; 2; 3; } f()
;
checkEval((function () { 42; })(), "undefined");

;__ce.end(undefined);
