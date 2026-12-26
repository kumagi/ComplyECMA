/*---
description: jint RegExpEngineRegressionTests::ALongGreedyRunNeedsNoFrameGrowthToSucceed
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = 'a' + 'b'.repeat(200000) + 'a'; /a.*a/.exec(s)[0].length
;
var s = 'b'.repeat(200000); checkEval(s.split(/b*/).length, "2");

;__ce.end(undefined);
