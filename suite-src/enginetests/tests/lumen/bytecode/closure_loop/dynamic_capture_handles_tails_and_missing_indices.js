/*---
description: lumen bytecode::closure_loop::tests::dynamic_capture_handles_tails_and_missing_indices
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let src=Array.from({length:91},(_,i)=>i);
        function reduce(v){
            const z=src[v&31];
            const n=11+(src[z]&15);
            const transform=x=>(x^z)+v;
            let s=3;
            for(let j=0;j<n;j++) s+=transform(src[j]);
            return s;
        }
        function repeat(){let a=0;for(let k=0;k<95;k++)a+=reduce(k);return a;}
        repeat()
;

        src[4]=12; src[2]=-5;
        let a2=repeat();
        delete src[7];
        checkEval([a2,repeat()].join("|"), "109455|108269");
    

;__ce.end(undefined);
