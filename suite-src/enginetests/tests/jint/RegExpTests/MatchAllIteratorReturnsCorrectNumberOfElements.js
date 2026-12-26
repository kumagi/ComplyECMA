/*---
description: jint RegExpTests::MatchAllIteratorReturnsCorrectNumberOfElements
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([...'one two three'.matchAll(/t/g)].length, "2");

;__ce.end(undefined);
