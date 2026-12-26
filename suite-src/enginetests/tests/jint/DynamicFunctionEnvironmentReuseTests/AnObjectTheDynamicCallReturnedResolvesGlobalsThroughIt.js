/*---
description: jint DynamicFunctionEnvironmentReuseTests::AnObjectTheDynamicCallReturnedResolvesGlobalsThroughIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var answer = 7;
;
var make = new Function('a', 'var b = a; return { read: function () { return answer; } };');
;
checkEval(make(1).read(), "7");

;__ce.end(undefined);
