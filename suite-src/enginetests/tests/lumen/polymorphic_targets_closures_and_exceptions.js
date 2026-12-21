/*---
description: lumen polymorphic_targets_closures_and_exceptions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function invoke(f, receiver, value) { return f.call(receiver, value); }
        function plus(v) { return this.n + v; }
        function minus(v) { return this.n - v; }
        function factory(n) { return function(v) { return this.n + n + v; }; }
        function fail(v) { throw v; }
        const receiver={n:20};
        for(let i=0;i<1000;i++) {
            assert(invoke(plus,receiver,2)===22);
            assert(invoke(minus,receiver,2)===18);
            assert(invoke(factory(i),receiver,2)===22+i);
            try { invoke(fail,receiver,receiver); assert(false); }
            catch(e) { assert(e===receiver); }
        }
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
