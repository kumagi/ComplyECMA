/*---
description: jint StringTests::SplitPolicyCopiesSmallSegmentsAndViewsLargeOnes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var seed = 'aB3$xQ9pLm0_kEwZ';
var s = seed;
while (s.length < 131072) s += s;
var small = 'a,b,c'.split(',');
var big = (s + '|tail').split('|');       // [s, 'tail']: first segment is ~the whole source -> view
;
small[0]
;
big[0]
;
checkEval(big.length === 2 && big[0] === s && big[1] === 'tail', "true");

;__ce.end(undefined);
