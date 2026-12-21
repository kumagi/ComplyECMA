/*---
description: lumen escaped_case_binding_remains_live
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function make(x) { switch(x) { case 0: let y=7; return () => ++y; default: return () => 0; } }
        for(let i=0;i<300;i++) { const f=make(0); assert(f()===8 && f()===9 && make(1)()===0); }
    
checkEval('passed', "passed");

;__ce.end(undefined);
