/*---
description: lumen bytecode::closure_loop::tests::shared_prefix_observes_rebinding_and_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let input=Array.from({length:57},(_,i)=>i-27);
        function fold(k){
            let total=k;
            const push=x=>{total+=x;};
            const get=()=>total;
            let out=17;
            for(let j=0;j<53;++j){push(input[j]^k);out+=get();}
            return out;
        }
        function repeat(k){let last;for(let j=0;j<70;j++)last=fold(k);return last;}
        let a=repeat(-123);
        input[0]=-2147483648;
        input[52]=2147483647;
        [a,repeat(2147483647),repeat(-2147483648),repeat(.25)].join("|")
;

        let hits=0;
        input=Array.from({length:57},(_,i)=>i);
        let a2=repeat(-1);
        Object.defineProperty(input,7,{get(){return ++hits;}});
        checkEval([a2,repeat(3),hits].join("|"), "-26271|28103|70");
    

;__ce.end(undefined);
