/*---
description: lumen deferred_closure_cleanup_preserves_escaped_callbacks_and_accessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        let getterCalls = 0;
        function make(n) {
            const box = { get value() { getterCalls++; return local(); } };
            function local() { return n; }
            function next() { return ++n; }
            function read() { return [box.value, next()]; }
            return {read};
        }
        const first = make(42);
        const last = make(100);
        for (let k=0; k<1000; k++) make(k);
        assert(getterCalls === 0);
        assert(first.read().join() === '42,43');
        $262.gc();
        assert(last.read().join() === '100,101');
        assert(first.read().join() === '43,44');
        assert(getterCalls === 3);
         } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
