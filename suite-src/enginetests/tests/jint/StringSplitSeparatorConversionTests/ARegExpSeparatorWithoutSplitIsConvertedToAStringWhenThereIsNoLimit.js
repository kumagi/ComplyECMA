/*---
description: jint StringSplitSeparatorConversionTests::ARegExpSeparatorWithoutSplitIsConvertedToAStringWhenThereIsNoLimit
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var log = [];
var re = /a/g;
Object.defineProperty(re, 'source', { get() { log.push('source'); return 'b'; } });
Object.defineProperty(re, 'flags', { get() { log.push('flags'); return 'i'; } });
var result = 'a/b/ic'.split(re);
checkEval(JSON.stringify([log, result]), "[[\"source\",\"flags\"],[\"a\",\"c\"]]");

;__ce.end(undefined);
