/*---
description: lumen arrow_reads_arguments_after_loop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function f() {
            for (var i = 0; i < 1; i++) {}
            return (() => arguments[0])();
        }
        assert(f(5) === 5);
        
checkEval('passed', "passed");

;__ce.end(undefined);
