/*---
description: lumen tests::function_bind_length_and_tostring
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a,b,c){}; f.bind().length
;
function f(a,b,c){}; checkEval(f.bind(null,1).length, "2");
var f=function(){}; Object.defineProperty(f,'length',{value:NaN}); checkEval(f.bind().length, "0");
var f=function(){}; Object.defineProperty(f,'length',{value:Infinity}); checkEval(f.bind(null,1).length, "Infinity");
checkEval((0, eval)("try{Function.prototype.toString.call({});'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);
