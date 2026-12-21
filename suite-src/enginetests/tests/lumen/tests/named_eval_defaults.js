/*---
description: lumen tests::named_eval_defaults
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var {a=function(){}}={}; a.name
;
var [b=()=>{}]=[]; checkEval(b.name, "b");
function f(c=function(){}){return c.name}; checkEval(f(), "c");
class C{ m=function(){} }; checkEval(new C().m.name, "m");
var d; ({d=class{}}={}); checkEval(d.name, "d");
var e; [e=function(){}]=[]; checkEval(e.name, "e");
var {x=1}={}; checkEval(x, "1");

;__ce.end(undefined);
