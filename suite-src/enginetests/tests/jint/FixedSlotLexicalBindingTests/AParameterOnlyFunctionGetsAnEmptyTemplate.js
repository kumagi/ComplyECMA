/*---
description: jint FixedSlotLexicalBindingTests::AParameterOnlyFunctionGetsAnEmptyTemplate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function add(a, b) { return a + b; }
;
checkEval(add(40, 2), "42");

;__ce.end(undefined);
