/*---
description: lumen lexical_receiver_ignores_call_bind_and_apply
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function make() { return (v) => { this.x=v; return this; }; }
        const a={}, b={};
        const f=make.call(a), g=make.call(b);
        for(let i=0;i<300;i++) {
            assert(f.call(b,i)===a && a.x===i);
            assert(g.apply(a,[i+1])===b && b.x===i+1);
            assert(f.bind(b)(i)===a);
        }
        function strict() { 'use strict'; return () => this; }
        assert(strict.call(undefined)()===undefined);
        assert(strict.call(null)()===null);
        assert(strict.call(7)()===7);
    
checkEval('passed', "passed");

;__ce.end(undefined);
