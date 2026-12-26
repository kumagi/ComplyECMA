/*---
description: jint ArrayIteratorReceiverTests::EntriesYieldsAPairForEveryIndexIncludingAbsentOnes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...Array.prototype.entries.call({length: 2})].map(e => e[0] + ':' + e[1]).join(',')
;
checkEval([...Array.prototype.entries.call({length: 3, 0: 'a', 2: 'c'})].map(e => e[0] + ':' + e[1]).join(','), "0:a,1:undefined,2:c");

;__ce.end(undefined);
