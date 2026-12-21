/*---
description: lumen tests::array_exotic_defineprop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[1,2,3]; Object.defineProperty(a,'length',{value:1}); a.length+','+(1 in a)
;
var a=[1]; Object.defineProperty(a,'5',{value:9,writable:true,enumerable:true,configurable:true}); checkEval(a.length, "6");
var a=[1]; Object.defineProperty(a,'length',{writable:false}); var ok=true; try{Object.defineProperty(a,'5',{value:9})}catch(e){} checkEval(a.length, "1");
var a=[1,2]; Object.defineProperty(a,'length',{value:5}); checkEval(a.length, "5");

;__ce.end(undefined);
