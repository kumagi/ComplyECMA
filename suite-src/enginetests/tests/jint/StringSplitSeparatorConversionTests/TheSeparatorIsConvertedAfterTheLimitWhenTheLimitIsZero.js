/*---
description: jint StringSplitSeparatorConversionTests::TheSeparatorIsConvertedAfterTheLimitWhenTheLimitIsZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var log = [];
var re = /a/;
re.toString = function () { log.push('separator'); return 'x'; };
var limit = { valueOf() { log.push('limit'); return 0; } };
var receiver = { toString() { log.push('this'); return 'abc'; } };
var result = String.prototype.split.call(receiver, re, limit);
checkEval(JSON.stringify([log, result]), "[[\"this\",\"limit\",\"separator\"],[]]");

;__ce.end(undefined);
