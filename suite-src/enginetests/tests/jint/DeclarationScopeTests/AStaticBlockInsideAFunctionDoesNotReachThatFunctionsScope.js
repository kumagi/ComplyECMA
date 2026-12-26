/*---
description: jint DeclarationScopeTests::AStaticBlockInsideAFunctionDoesNotReachThatFunctionsScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { class C { static { var x = 1; function xf() {} } } return typeof x + ' ' + typeof xf; })(), "undefined undefined");

;__ce.end(undefined);
