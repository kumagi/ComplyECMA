/*---
description: jint ArgumentsCacheBehaviorTests::ParameterWriteAfterMaterializationSurvivesReturn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ function f(a){ var s=arguments[0]; a=9; return arguments; } return f(1)[0]; })()
;
checkEval((function(){ function f(a){ Object.keys(arguments); a=9; return arguments; } return f(1)[0]; })(), "9");
checkEval((function(){ function f(a){ arguments[0]=9; Object.keys(arguments); return arguments; } return f(1)[0]; })(), "9");

;__ce.end(undefined);
