/*---
description: lumen nested_arrows_forward_this_through_captured_activations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function make() { return (x) => () => [this,x]; }
        const a={}, b={}; const f=make.call(a), g=make.call(b);
        for(let i=0;i<300;i++) {
            const left=f(i), right=g(i+1);
            const l=left(), r=right();
            assert(l[0]===a && l[1]===i && r[0]===b && r[1]===i+1);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
