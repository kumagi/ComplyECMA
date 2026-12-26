/*---
description: jint ArrayIteratorReceiverTests::KeysAndEntriesTakeTheSameReceivers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...Array.prototype.keys.call({})].length
;
checkEval([...Array.prototype.keys.call({length: '2'})].join(','), "0,1");
checkEval([...Array.prototype.entries.call({})].length, "0");
checkEval([...Array.prototype.entries.call({length: '2', 0: 'x', 1: 'y'})].map(e => e.join(':')).join(','), "0:x,1:y");

;__ce.end(undefined);
