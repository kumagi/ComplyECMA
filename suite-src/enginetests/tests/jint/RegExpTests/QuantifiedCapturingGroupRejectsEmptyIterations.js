/*---
description: jint RegExpTests::QuantifiedCapturingGroupRejectsEmptyIterations
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(/(a*)*/.exec('b'))
;
checkEval(JSON.stringify(/(a*)*/.exec('ab')), "[\"a\",\"a\"]");
checkEval(JSON.stringify(/(a|)*/.exec('b')), "[\"\",null]");
checkEval(JSON.stringify(/(\b)*/.exec('a')), "[\"\",null]");

;__ce.end(undefined);
