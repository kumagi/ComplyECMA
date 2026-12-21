/*---
description: lumen tests::for_head_no_in
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x; for (x in {a:1}); x
;
for (var i=('x' in {x:1})?0:5; i<1; i++); checkEval(i, "1");
var a={b:1}; for (var k=[('b' in a)]; false;); checkEval(k[0], "true");
var r=0; for (var i of [1,2,3]) r+=i; checkEval(r, "6");
var c=0; for (var k in {a:1,b:2,c:3}) c++; checkEval(c, "3");
checkEval('q' in {q:1}, "true");

;__ce.end(undefined);
