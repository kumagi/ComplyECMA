/*---
description: jint StringSplitEmptySeparatorTests::TheArgumentsAreConvertedInSpecificationOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var subject = { toString() { log.push('this'); return 'abc'; } };
var limit = { valueOf() { log.push('limit'); return 2; } };
var separator = { toString() { log.push('separator'); return ''; } };
var r = String.prototype.split.call(subject, separator, limit);
checkEval(log.join(',') + '|' + r.join(''), "this,limit,separator|ab");

;__ce.end(undefined);
