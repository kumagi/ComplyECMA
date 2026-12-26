/*---
description: jint StringSplitSeparatorConversionTests::AnObjectSeparatorWithoutSplitIsConvertedExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
var separator = { toString() { calls++; return ','; } };
var result = 'a,b'.split(separator);
var afterFirst = calls;
var empty = 'a,b'.split(separator, 0);
checkEval(JSON.stringify([afterFirst, calls, result, empty]), "[1,2,[\"a\",\"b\"],[]]");

;__ce.end(undefined);
