/*---
description: jint ArgumentsCacheBehaviorTests::MappedArgumentWriteSurvivesFunctionReturn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ function f(a){ arguments[0]=99; return arguments; } return f(1)[0]; })()
;
checkEval((function(){ function f(a){ arguments[0]=99; return arguments; } return JSON.stringify(f(1)); })(), "{\"0\":99}");

;__ce.end(undefined);
