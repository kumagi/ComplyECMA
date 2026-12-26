/*---
description: jint EvalTests::FunctionDeclarationsInStrictEvalAreHoistedAndCallable
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval('function h() { return 7; } h();')
;
checkEval(eval('var f; function f() { return 1; } f();'), "1");
checkEval(eval('var r = early(); function early() { return v; } var v = 5; r === undefined ? early() : -1;'), "5");

;__ce.end(undefined);
