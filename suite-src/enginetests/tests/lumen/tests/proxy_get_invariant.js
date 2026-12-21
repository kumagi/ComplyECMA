/*---
description: lumen tests::proxy_get_invariant
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t={};Object.defineProperty(t,'x',{value:1,writable:false,configurable:false});var p=new Proxy(t,{get(){return 1}});p.x
;
var t={x:1};var p=new Proxy(t,{get(){return 9}});checkEval(p.x, "9");

;__ce.end(undefined);
