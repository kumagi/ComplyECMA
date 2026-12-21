/*---
description: lumen tests::proxy_misc_traps
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log=''; var p=new Proxy({},{setPrototypeOf(t,pr){log+='sp';return true}}); Object.setPrototypeOf(p,null); log
;
var t={};Object.preventExtensions(t);var p=new Proxy(t,{isExtensible(){return false}}); checkEval(Object.isExtensible(p), "false");
var log=''; var p=new Proxy({},{preventExtensions(t){log+='pe';Object.preventExtensions(t);return true}}); Object.preventExtensions(p); checkEval(log, "pe");
var t={}; var p=new Proxy(t,{}); Object.setPrototypeOf(p,Array.prototype); checkEval(Object.getPrototypeOf(t)===Array.prototype, "true");

;__ce.end(undefined);
