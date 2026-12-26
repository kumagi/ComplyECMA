/*---
description: jint ArgumentsCacheBehaviorTests::MappedParameterWriteSurvivesFunctionReturn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ function f(a){ a=42; return arguments; } return f(1)[0]; })()
;
checkEval((function(){ function f(a,b){ b=88; return arguments; } var r=f(1,2); return r[0]+','+r[1]; })(), "1,88");

;__ce.end(undefined);
