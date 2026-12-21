/*---
description: lumen tests::define_property_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={}; Object.defineProperty(o,'x',{value:1,writable:true,enumerable:true,configurable:true}); Object.defineProperty(o,'x',{enumerable:false}); var d=Object.getOwnPropertyDescriptor(o,'x'); d.value+','+d.writable+','+d.enumerable
;
var o={}; Object.defineProperty(o,'x',{value:1,configurable:false}); checkEval(Reflect.defineProperty(o,'x',{value:2}), "false");
var o={}; Object.defineProperty(o,'x',{value:42}); checkEval(o.x, "42");
var o={}; Object.defineProperty(o,'x',{get(){return 7}}); checkEval(o.x, "7");
var o={}; Object.defineProperty(o,'x',{value:1,configurable:true}); Object.defineProperty(o,'x',{value:2}); checkEval(o.x, "2");

;__ce.end(undefined);
