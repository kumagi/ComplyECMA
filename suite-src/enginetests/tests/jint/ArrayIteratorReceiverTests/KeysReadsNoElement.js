/*---
description: jint ArrayIteratorReceiverTests::KeysReadsNoElement
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var receiver = { length: 2, get 0() { reads++; return 'a'; }, get 1() { reads++; return 'b'; } };
checkEval([...Array.prototype.keys.call(receiver)].join(',') + ' ' + reads, "0,1 0");

;__ce.end(undefined);
