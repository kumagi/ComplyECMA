/*---
description: jint StringSplitSeparatorConversionTests::TheSeparatorIsConvertedAfterTheLimitWhenTheLimitIsNotZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var log = [];
var re = /a/;
re.toString = function () { log.push('separator'); return 'b'; };
var limit = { valueOf() { log.push('limit'); return 2; } };
var receiver = { toString() { log.push('this'); return 'abcbd'; } };
var result = String.prototype.split.call(receiver, re, limit);
checkEval(JSON.stringify([log, result]), "[[\"this\",\"limit\",\"separator\"],[\"a\",\"c\"]]");

;__ce.end(undefined);
