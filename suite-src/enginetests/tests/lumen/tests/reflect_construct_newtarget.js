/*---
description: lumen tests::reflect_construct_newtarget
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function isC(f){try{Reflect.construct(function(){},[],f);return true}catch(e){return false}} isC(function(){})+','+isC(Math.max)+','+isC(Array)+','+isC(()=>{})
;
checkEval(Reflect.construct(Array,[1,2,3]).length, "3");
checkEval(typeof Reflect.construct(function(){this.x=1},[]), "object");
class C{}; checkEval(Reflect.construct(C,[]) instanceof C, "true");

;__ce.end(undefined);
