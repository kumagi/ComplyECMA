/*---
description: jint RegExpTests::QuantifiedGroupCapturesAreClearedOnEachIteration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(/((a)|b)+/.exec('ab'))
;
checkEval(JSON.stringify(/(?:(a)|b)+/.exec('ab')), "[\"ab\",null]");

;__ce.end(undefined);
