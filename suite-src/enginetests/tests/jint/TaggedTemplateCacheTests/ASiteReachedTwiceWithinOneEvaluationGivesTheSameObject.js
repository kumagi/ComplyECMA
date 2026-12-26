/*---
description: jint TaggedTemplateCacheTests::ASiteReachedTwiceWithinOneEvaluationGivesTheSameObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function t(s) { return s; } function f() { return t`x`; } checkEval(f() === f(), "true");

;__ce.end(undefined);
