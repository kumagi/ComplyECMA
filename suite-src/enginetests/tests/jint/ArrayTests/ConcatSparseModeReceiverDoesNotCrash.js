/*---
description: jint ArrayTests::ConcatSparseModeReceiverDoesNotCrash
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = [];
s[5000000] = 1;
var r = s.concat([2]);
checkEval(JSON.stringify([r.length, r[5000000], r[5000001], 0 in r]), "[5000002,1,2,false]");

;__ce.end(undefined);
