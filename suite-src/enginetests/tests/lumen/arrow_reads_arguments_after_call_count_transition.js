/*---
description: lumen arrow_reads_arguments_after_call_count_transition
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function f() { return (() => arguments[0])(); }
        for (let i = 0; i < 300; i++) assert(f(i) === i);
        
checkEval('passed', "passed");

;__ce.end(undefined);
