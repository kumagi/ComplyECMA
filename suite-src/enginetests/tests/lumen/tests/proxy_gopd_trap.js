/*---
description: lumen tests::proxy_gopd_trap
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p=new Proxy({},{getOwnPropertyDescriptor(t,k){return {value:42,configurable:true}}}); Object.getOwnPropertyDescriptor(p,'x').value
;
var p=new Proxy({},{getOwnPropertyDescriptor(){return undefined}}); Object.getOwnPropertyDescriptor(p,'x')
;
var p=new Proxy({a:5},{}); checkEval(Object.getOwnPropertyDescriptor(p,'a').value, "5");
var log=''; var p=new Proxy({},{getOwnPropertyDescriptor(t,k){log+=k;return {value:1,configurable:true}}}); Object.getOwnPropertyDescriptor(p,'foo'); checkEval(log, "foo");
var p=new Proxy({},{getOwnPropertyDescriptor(){return {value:9,configurable:true}}}); checkEval(Object.getOwnPropertyDescriptor(p,'x').writable, "false");

;__ce.end(undefined);
