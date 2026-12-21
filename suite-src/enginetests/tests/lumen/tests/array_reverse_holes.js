/*---
description: lumen tests::array_reverse_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3].reverse().join(',')
;
var a=[1,,3]; a.reverse(); checkEval([a[0], a.hasOwnProperty(1), a[2]].join(','), "3,false,1");

;__ce.end(undefined);
