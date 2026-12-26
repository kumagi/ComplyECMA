/*---
description: jint StringTests::SliceCoercesTheReceiverBeforeItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var o = { toString: function () { log.push('this'); return 'abcdef'; } };
var start = { valueOf: function () { log.push('start'); return 1; } };
var end = { valueOf: function () { log.push('end'); return 3; } };
checkEval(String.prototype.slice.call(o, start, end) + '|' + log.join(','), "bc|this,start,end");

;__ce.end(undefined);
