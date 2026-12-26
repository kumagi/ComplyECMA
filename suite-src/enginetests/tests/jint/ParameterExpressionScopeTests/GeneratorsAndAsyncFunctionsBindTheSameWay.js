/*---
description: jint ParameterExpressionScopeTests::GeneratorsAndAsyncFunctionsBindTheSameWay
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function h(x = 1) { await 0; eval('var x'); return String(x) } h()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "undefined");

;__ce.end(undefined, $DONE);
