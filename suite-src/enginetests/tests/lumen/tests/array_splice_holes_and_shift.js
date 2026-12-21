/*---
description: lumen tests::array_splice_holes_and_shift
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[1,2,3,4,5]; var r=a.splice(1,2,'x'); a.join(',')+'|'+r.join(',')
;
var c=[1,2,3]; c.splice(1,0,'a','b'); checkEval(c.join(','), "1,a,b,2,3");
var b=[1,,3,4]; var r=b.splice(0,2); checkEval([r.hasOwnProperty(1), b.join(',')].join('|'), "false|3,4");

;__ce.end(undefined);
