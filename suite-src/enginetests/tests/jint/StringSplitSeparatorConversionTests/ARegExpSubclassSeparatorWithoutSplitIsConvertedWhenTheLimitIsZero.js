/*---
description: jint StringSplitSeparatorConversionTests::ARegExpSubclassSeparatorWithoutSplitIsConvertedWhenTheLimitIsZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
class Pattern extends RegExp {}
var calls = 0;
var re = new Pattern('a');
re.toString = function () { calls++; return 'x'; };
var result = 'abc'.split(re, 0);
checkEval(JSON.stringify([calls, result]), "[1,[]]");

;__ce.end(undefined);
