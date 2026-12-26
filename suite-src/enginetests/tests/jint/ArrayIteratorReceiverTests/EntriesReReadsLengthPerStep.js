/*---
description: jint ArrayIteratorReceiverTests::EntriesReReadsLengthPerStep
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var receiver = { 0: 'x', 1: 'y', get length() { reads++; return 2; } };
var seen = [...Array.prototype.entries.call(receiver)].map(e => e.join(':')).join(',');
checkEval(seen + ' ' + reads, "0:x,1:y 3");

;__ce.end(undefined);
