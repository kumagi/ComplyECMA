/*---
description: lumen tests::dstr_target_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a,b; ({a,b}={a:1,b:2}); a+','+b
;
var a,b; [a,b]=[3,4]; checkEval(a+','+b, "3,4");
var o={}; ({a:o.x}={a:5}); checkEval(o.x, "5");
var a,b; ({a=1,b=2}={a:9}); checkEval(a+','+b, "9,2");

;__ce.end(undefined);
