/*---
description: lumen tests::proxy
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p = new Proxy({a:1}, {}); p.a
;
var p = new Proxy({}, { get(t,k){ return 'X'+k; } }); checkEval(p.foo, "Xfoo");
var t={}; var p = new Proxy(t, { set(o,k,v){ o[k]=v*2; return true; } }); p.x=5; checkEval(t.x, "10");
var p = new Proxy({}, { has(){ return true; } }); checkEval('anything' in p, "true");
var p = new Proxy(function(a,b){return a+b;}, {}); checkEval(p(2,3), "5");
var p = new Proxy(()=>0, { apply(t,th,args){ return args[0]*10; } }); checkEval(p(7), "70");
var p = new Proxy(function(){ this.v=1; }, {}); checkEval(new p().v, "1");

;__ce.end(undefined);
