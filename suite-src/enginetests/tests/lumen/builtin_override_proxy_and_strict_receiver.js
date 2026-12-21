/*---
description: lumen builtin_override_proxy_and_strict_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function invoke(f, receiver, value) { return f.call(receiver, value); }
        function target(v) { 'use strict'; return this === undefined ? v : this; }
        for(let i=0;i<300;i++) assert(invoke(target,undefined,7)===7);
        target.call=function(r,v) { return v+1; };
        assert(invoke(target,null,7)===8);
        delete target.call;
        assert(invoke(target,null,7)===null);
        const proxy=new Proxy(target,{apply(f,r,a) { return a[0]+2; }});
        assert(invoke(proxy,undefined,7)===9);
        assert(invoke(target,3,7)===3);
        assert(invoke(Math.abs,undefined,-7)===7);
        const bound=target.bind(undefined);
        assert(invoke(bound,null,7)===7);
        assert(invoke((v)=>v+3,null,7)===10);
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
