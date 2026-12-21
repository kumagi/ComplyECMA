/*---
description: lumen builtins::collections::lookup::tests::warmed_calls_observe_method_replacement_and_receiver_brands
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map([[1,2]]),s=new Set([1]);
            function get(c,k) {return c.get(k);}
            function has(c,k) {return c.has(k);}
            function throws(f) {let yes=false;try {f();}catch(e){yes=e instanceof TypeError;}assert(yes);}
            for(let i=0;i<1000;i++) assert(get(m,1)===2 && has(m,1) && has(s,1));
            m.get=function(k){return k+8;}; assert(get(m,1)===9); delete m.get;
            m.has=function(){return false;}; assert(!has(m,1)); delete m.has;
            s.has=function(){return false;}; assert(!has(s,1)); delete s.has;
            assert(get(m,1)===2 && has(m,1) && has(s,1));
            throws(()=>get(new Proxy(m,{}),1));
            throws(()=>get({get:Map.prototype.get},1));
            throws(()=>has({has:Set.prototype.has},1));
            s.get=Map.prototype.get; throws(()=>get(s,1));
            m.has=Set.prototype.has; throws(()=>has(m,1)); delete m.has;
            const weak=new WeakMap();weak.get=Map.prototype.get;throws(()=>get(weak,1));
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);
