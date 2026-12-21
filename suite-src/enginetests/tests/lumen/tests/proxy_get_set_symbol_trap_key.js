/*---
description: lumen tests::proxy_get_set_symbol_trap_key
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=Symbol(); var t=new Proxy({},{get(_,k){return k===s?42:0}}); var p=new Proxy(t,{get:null}); p[s]
;
var s=Symbol(); var got; var p=new Proxy({},{set(_,k,v){got=(k===s);return true}}); p[s]=1; checkEval(String(got), "true");
var p=new Proxy(new Proxy(new String('str'),{}),{get:null}); checkEval(p.length+','+p[0], "3,s");

;__ce.end(undefined);
