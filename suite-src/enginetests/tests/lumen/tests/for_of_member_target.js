/*---
description: lumen tests::for_of_member_target
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={}; for (o.p of [1,2,3]); o.p
;
var o={}; for (o['k'] of [9]); checkEval(o.k, "9");
var a=[]; for ([a[0]] of [[5]]); checkEval(a[0], "5");
var o={}; for (o.x in {a:1,b:2}); checkEval(o.x, "b");
var x; var s=''; for (x in {a:1,b:2}) s+=x; checkEval(s, "ab");
var o={}; [o.p]=[7]; checkEval(o.p, "7");

;__ce.end(undefined);
