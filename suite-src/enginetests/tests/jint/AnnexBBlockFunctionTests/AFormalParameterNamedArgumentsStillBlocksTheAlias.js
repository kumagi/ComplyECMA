/*---
description: jint AnnexBBlockFunctionTests::AFormalParameterNamedArgumentsStillBlocksTheAlias
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(arguments){ { function arguments(){} } return typeof arguments; })()
;
checkEval((function(f){ { function f(){} } return f; })(1), "1");

;__ce.end(undefined);
