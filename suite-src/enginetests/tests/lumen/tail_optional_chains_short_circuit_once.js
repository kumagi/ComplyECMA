/*---
description: lumen tail_optional_chains_short_circuit_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
function assert(x) { if (!x) throw new Error('assertion'); }

        let n = 0;
        function nil() { n++; return null; }
        function fail() { throw new Error('argument evaluated'); }
        const member = () => nil()?.f(fail());
        const call = () => nil()?.()(fail());
        const nested = () => nil()?.f.g(fail());
        assert(member() === undefined && n === 1);
        assert(call() === undefined && n === 2);
        assert(nested() === undefined && n === 3);
    
checkEval('passed', "passed");

;__ce.end(undefined);
