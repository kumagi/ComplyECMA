/*---
description: lumen bytecode::closure_loop::tests::different_dispatch_tables_and_integer_extremes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const input=Array.from({length:99},(_,i)=>i-48);
        function select(v){
            const table=[p=>p*v,p=>p-v];
            let result=9;
            for(let i=0;i<93;++i){
                const fn=table[input[i]&1];
                result+=fn(i);
            }
            return result;
        }
        function repeat(v){let a;for(let k=0;k<80;k++)a=select(v);return a;}
        [repeat(-2147483648),repeat(2147483647)].join("|")
;

        input[3]=91; input[4]=1;
        checkEval([repeat(42),repeat(-0),repeat(1.5)].join("|"), "90791|2129|5295.5");
    

;__ce.end(undefined);
