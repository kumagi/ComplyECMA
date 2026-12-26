/*---
description: jint StringSplitSeparatorConversionTests::AnAbruptLimitConversionStopsBeforeTheSeparatorIsConverted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var log = [];
var re = /a/;
re.toString = function () { log.push('separator'); return 'b'; };
var limit = { valueOf() { log.push('limit'); throw new EvalError('limit'); } };
var outcome;
try { 'abc'.split(re, limit); outcome = 'returned'; } catch (e) { outcome = e.name; }
checkEval(JSON.stringify([log, outcome]), "[[\"limit\"],\"EvalError\"]");

;__ce.end(undefined);
