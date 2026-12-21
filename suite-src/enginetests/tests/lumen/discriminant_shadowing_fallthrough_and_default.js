/*---
description: lumen discriminant_shadowing_fallthrough_and_default
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function f(x) {
            let y=0;
            switch(y) { case 0: let y=7; case 1: return y+x; }
        }
        function g(x) {
            switch(x) { case 1: return 1; default: let y=3; case 2: return y; }
        }
        for(let i=0;i<300;i++) {
            assert(f(i)===i+7 && g(0)===3 && g(1)===1);
            try { g(2); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
