/*---
description: jint StringSplitSeparatorConversionTests::ARegExpWithItsSplitMethodIsNeverConvertedToAString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
var re = /b/;
re.toString = function () { calls++; return 'x'; };
var zero = 'abc'.split(re, 0);
var all = 'abc'.split(re);
checkEval(JSON.stringify([calls, zero, all]), "[0,[],[\"a\",\"c\"]]");

;__ce.end(undefined);
