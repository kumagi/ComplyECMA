/*---
description: lumen tests::destructuring_assignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a,b; [a,b]=[1,2]; a+','+b
;
var a,b; ({a,b}={a:3,b:4}); checkEval(a+','+b, "3,4");
var a,r; [a,...r]=[1,2,3]; checkEval(a+'/'+r.join(','), "1/2,3");
var o={}; [o.x,o.y]=[5,6]; checkEval(o.x+','+o.y, "5,6");
var a=9; [a=7]=[]; checkEval(a, "7");
var a,b; ({x:a,y:b}={x:1,y:2}); checkEval(a+','+b, "1,2");
var a,rest; ({a,...rest}={a:1,b:2,c:3}); checkEval(a+'/'+Object.keys(rest).join(','), "1/b,c");
var a,b; [a,,b]=[1,2,3]; checkEval(a+','+b, "1,3");
var a,b; [[a],{x:b}]=[[7],{x:8}]; checkEval(a+','+b, "7,8");

;__ce.end(undefined);
