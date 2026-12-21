/*---
description: lumen tests::array_copy_within_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3,4,5].copyWithin(0,3).join(',')
;
var a=[1,2,3]; delete a[1]; a.copyWithin(0,1); checkEval([a.hasOwnProperty(0), a[1]].join(','), "false,3");

;__ce.end(undefined);
