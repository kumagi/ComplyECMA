/*---
description: jint AnnexBBlockFunctionTests::ALabelledFunctionAtTheTopLevelOfAFunctionBodyStillHoists
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ var seen = f(); l: function f(){ return 1; } return seen; })(), "1");

;__ce.end(undefined);
