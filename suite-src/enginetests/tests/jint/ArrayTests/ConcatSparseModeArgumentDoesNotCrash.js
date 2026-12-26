/*---
description: jint ArrayTests::ConcatSparseModeArgumentDoesNotCrash
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = [];
s[5000000] = 1;
var r = ['x'].concat(s);
checkEval(JSON.stringify([r.length, r[0], r[5000001], 1 in r]), "[5000002,\"x\",1,false]");

;__ce.end(undefined);
