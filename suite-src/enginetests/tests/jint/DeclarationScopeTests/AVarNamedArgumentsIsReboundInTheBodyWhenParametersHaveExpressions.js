/*---
description: jint DeclarationScopeTests::AVarNamedArgumentsIsReboundInTheBodyWhenParametersHaveExpressions
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(h = () => arguments) { var arguments; return arguments === h(); } f();
;
function f(h = () => arguments) { var arguments; arguments = 0; return arguments === h(); } checkEval(f(), "false");
function f(h = () => arguments) { var arguments = 0; return arguments === h(); } checkEval(f(), "false");

;__ce.end(undefined);
