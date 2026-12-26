/*---
description: jint AnnexBBlockFunctionTests::ALabelledBlockFunctionIsScopedToTheBlockAndStillGetsTheAlias
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ var seen; { seen = f(); l: function f(){ return 1; } } return seen + ',' + f(); })()
;
checkEval((function(){ { function f(){ return 1; } l0: l: function f(){ return 2; } } return f(); })(), "2");

;__ce.end(undefined);
