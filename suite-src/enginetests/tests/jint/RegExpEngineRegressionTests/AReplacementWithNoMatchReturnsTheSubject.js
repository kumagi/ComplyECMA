/*---
description: jint RegExpEngineRegressionTests::AReplacementWithNoMatchReturnsTheSubject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = 'abc'.repeat(10); checkEval(s.replace(/zz/g, 'x') === s, "true");

;__ce.end(undefined);
