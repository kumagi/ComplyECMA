/*---
description: jint StringSplitSeparatorConversionTests::ARegExpSeparatorWithoutSplitIsConvertedToAStringWhenTheLimitIsZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var log = [];
var re = /a/g;
Object.defineProperty(re, 'source', { get() { log.push('source'); return 'b'; } });
Object.defineProperty(re, 'flags', { get() { log.push('flags'); return 'i'; } });
var result = 'a/b/ic'.split(re, 0);
checkEval(JSON.stringify([log, result]), "[[\"source\",\"flags\"],[]]");

;__ce.end(undefined);
