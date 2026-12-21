/*---
description: lumen bytecode::array_fold::tests::private_arrays_match_interpreter
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const input=Array.from({length:49},(_,i)=>i*19-431);
            function compute(n){return input.map(t=>t+n).filter(t=>t%7===0).reduce((a,b)=>a+b,4)}
            function drive(){let out=[];for(let i=-8;i<12;i++){
                input[3]=i; out.push(compute(i));
            }return out.join()}
            checkEval(drive(), "-143,382,4,543,529,-241,298,-94,445,53,592,571,-192,347,-45,508,102,641,613,-143");
        

;__ce.end(undefined);
