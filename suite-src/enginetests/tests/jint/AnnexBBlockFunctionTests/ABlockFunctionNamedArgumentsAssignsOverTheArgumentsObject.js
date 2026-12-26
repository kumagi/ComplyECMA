/*---
description: jint AnnexBBlockFunctionTests::ABlockFunctionNamedArgumentsAssignsOverTheArgumentsObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ var before = typeof arguments; { function arguments(){} } return before + ',' + typeof arguments; })()
;
(function(x){ { function arguments(){} } return typeof arguments; })()
;
checkEval((function(..._){ { function arguments(){} } return typeof arguments; })(), "function");

;__ce.end(undefined);
