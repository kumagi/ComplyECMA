/*---
description: jint RegExpConstructionPathTests::AnEmptyPatternMatchesTheEmptyStringAtZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new RegExp().exec('abc').index
;
checkEval(new RegExp('').test(''), "true");
checkEval(new RegExp(undefined, 'g').exec('abc')[0] === '', "true");
checkEval('abc'.split(new RegExp()).join('|'), "a|b|c");

;__ce.end(undefined);
