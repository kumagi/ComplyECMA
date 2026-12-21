/*---
description: lumen tests::named_evaluation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f=function(){}; f.name
;
let g=()=>{}; checkEval(g.name, "g");
var h; h=function(){}; checkEval(h.name, "h");
checkEval(({m(){}}).m.name, "m");
checkEval(({foo:function(){}}).foo.name, "foo");
var C=class{}; checkEval(C.name, "C");
checkEval(Object.getOwnPropertyDescriptor({get x(){}},'x').get.name, "get x");
function named(){}; var x=named; checkEval(x.name, "named");
checkEval((function foo(){}).name, "foo");

;__ce.end(undefined);
