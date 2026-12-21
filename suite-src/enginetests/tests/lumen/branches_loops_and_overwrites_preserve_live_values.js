/*---
description: lumen branches_loops_and_overwrites_preserve_live_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion failed'); }
             
        function branch(x,b) { if(b) return x; return x.answer; }
        function loop(x,n) { let sum=0; while(n-->0) sum+=x.answer; return sum; }
        function overwrite(x) { let y=identity(x); x={answer:9}; return y.answer+x.answer; }
        function identity(x) { return x; }
        for(let i=0;i<300;i++) {
            let x={answer:7};
            assert(branch(x,true)===x && branch(x,false)===7);
            assert(loop(x,5)===35 && overwrite(x)===16);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
