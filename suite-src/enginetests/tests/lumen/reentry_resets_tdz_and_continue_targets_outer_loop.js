/*---
description: lumen reentry_resets_tdz_and_continue_targets_outer_loop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function f() {
            let sum=0;
            for(let i=0;i<4;i++) {
                switch(i) { case 0: let x=7; sum+=x; continue; case 1: return x; }
            }
            return sum;
        }
        function g() {
            let sum=0;
            outer: for(let i=0;i<4;i++) {
                switch(i) { case 0: let x=7; sum+=x; continue outer; default: break; }
                sum+=i;
            }
            return sum;
        }
        for(let i=0;i<300;i++) {
            try { f(); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            assert(g()===13);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
