/*---
description: lumen conditional_return_guards_replay_effectful_calls_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function skip() { if (this.x !== 7) { this.effects++; return this.x; } }
        function gate(x) { if (x.n < 0) return; return ++x.calls; }
        function ignore(a) {}
        function call(o) { return o.f(); }
        function pass(o) { return gate(o); }
        function empty(o,a) { return o.f(a); }
        let o = {x: 7, n: -1, effects: 0, calls: 0, f: skip};
        let e = {f: ignore};
        for(let i=0; i<3000; i++) {
            if (call(o)!==undefined || pass(o)!==undefined || empty(e,o)!==undefined) throw 1;
        }
        if (o.effects || o.calls) throw 2;
        o.x = NaN; o.n = NaN;
        if (!Number.isNaN(call(o)) || pass(o)!==1 || o.effects!==1) throw 3;
        let reads=0, conversions=0;
        Object.defineProperty(o,'x',{get(){ reads++; return 7; }});
        o.n={valueOf(){ conversions++; return -1; }};
        if (call(o)!==undefined || pass(o)!==undefined || reads!==1 || conversions!==1) throw 4;
        Object.defineProperty(o,'n',{get(){throw 51;}});
        try { pass(o); throw 5; } catch(exc) { if(exc!==51) throw exc; }
        if(empty(e,e)!==undefined || empty(e,ignore)!==undefined || empty(e,3)!==undefined) throw 6;
        o.f=function(){return 19;};
        if(call(o)!==19 || skip.call({x:2,effects:0})!==2) throw 7;
        checkEval('passed', "passed");
        

;__ce.end(undefined);
