/*---
description: lumen recursive_forwarding_and_argument_ownership
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function invoke(f,r,a,b,c) { return f.call(r,a,b,c); }
        function identity(a,b,c) { return [this,a,b,c]; }
        const r={},a={},b={},c={};
        for(let i=0;i<500;i++) {
            const out=invoke(identity,r,a,b,c);
            assert(out[0]===r && out[1]===a && out[2]===b && out[3]===c);
        }
        function recurse(n) { return n ? recurse.call(this,n-1)+1 : this.n; }
        for(let i=0;i<300;i++) assert(recurse.call({n:2},20)===22);
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
