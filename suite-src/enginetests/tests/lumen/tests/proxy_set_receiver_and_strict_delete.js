/*---
description: lumen tests::proxy_set_receiver_and_strict_delete
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ctx; var t={set attr(v){ctx=this}}; var p=new Proxy(t,{set:null}); p.attr=1; ctx===p
;
'use strict'; var f=function(){}; var p=new Proxy(new Proxy(f,{}),{}); try{delete p.prototype;'no'}catch(e){e.constructor.name}
;
var o={a:1,b:2}; var p=new Proxy(new Proxy(o,{}),{ownKeys:null}); checkEval(Object.keys(p).join(','), "a,b");

;__ce.end(undefined);
