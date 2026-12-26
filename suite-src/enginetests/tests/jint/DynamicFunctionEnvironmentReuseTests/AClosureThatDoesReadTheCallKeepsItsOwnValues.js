/*---
description: jint DynamicFunctionEnvironmentReuseTests::AClosureThatDoesReadTheCallKeepsItsOwnValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var make = new Function('a', 'var b = a * 10; return function () { return b; };');
;
var first = make(1); var second = make(2);
;
checkEval(first(), "10");
checkEval(second(), "20");

;__ce.end(undefined);
