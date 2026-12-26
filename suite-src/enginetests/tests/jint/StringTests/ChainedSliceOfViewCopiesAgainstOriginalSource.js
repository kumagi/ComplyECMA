/*---
description: jint StringTests::ChainedSliceOfViewCopiesAgainstOriginalSource
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var seed = 'aB3$xQ9pLm0_kEwZ';
var s = seed;
while (s.length < 524288) s += s;         // 512K
var v1 = s.slice(0, 262144);              // half -> view
var small = v1.slice(0, 200000);          // rebased; copies against the 512K source
;
v1
;
small
;
checkEval(small.length === 200000 && small === JSON.parse(JSON.stringify(s.slice(0, 200000))) ? 'ok' : 'fail', "ok");

;__ce.end(undefined);
