/*---
description: lumen tests::array_iteration_proxy_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls=0; var p=new Proxy({length:2,0:'a',1:'b'},{get(o,k){return o[k];}});Array.prototype.every.call(p,function(){calls++;return true;});Array.prototype.some.call(p,function(){calls++;return false;});calls
;
var calls=0; var p=new Proxy({length:3,0:1,1:2,2:3},{has(o,k){return k!=='1';}});Array.prototype.forEach.call(p,function(){calls++;});checkEval(calls, "2");
var p=new Proxy({length:3,0:2,1:4,2:5},{}); checkEval(Array.prototype.every.call(p,x=>x%2===0), "false");
var p=new Proxy({length:3,0:1,1:3,2:4},{}); checkEval(Array.prototype.some.call(p,x=>x%2===0), "true");

;__ce.end(undefined);
