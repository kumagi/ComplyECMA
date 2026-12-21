/*---
description: lumen case_tests_see_tdz_and_const_writes_throw
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function f() { let x=0; switch(x) { case x: const x=1; return x; } }
        function g() { switch(0) { case 0: const x=1; x=2; return x; } }
        for(let i=0;i<300;i++) {
            try { f(); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            try { g(); assert(false); } catch(e) { assert(e instanceof TypeError); }
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
