/*---
description: lumen tests::proxy_more_invariants
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t={x:1};var p=new Proxy(t,{has(){return true}});'y' in p
;
var p=new Proxy({},{isExtensible(){return true}});checkEval(Object.isExtensible(p), "true");

;__ce.end(undefined);
