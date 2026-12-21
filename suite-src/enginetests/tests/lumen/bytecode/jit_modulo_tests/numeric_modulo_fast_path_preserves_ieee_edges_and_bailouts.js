/*---
description: lumen bytecode::jit_modulo_tests::numeric_modulo_fast_path_preserves_ieee_edges_and_bailouts
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function rem(a,b){return a%b;}
            for(let i=0;i<64;i++)if(rem(100+i,7)!==(100+i)%7)throw 'warmup';
            if(!Object.is(rem(-0,3),-0))throw 'negative zero';
            if(!Object.is(rem(-5,Infinity),-5))throw 'infinite divisor';
            if(!Number.isNaN(rem(1,0))||!Number.isNaN(rem(Infinity,3))||!Number.isNaN(rem(NaN,3)))throw 'nan';
            let order='';
            const left={valueOf(){order+='L';return 11;}};
            const right={valueOf(){order+='R';return 4;}};
            if(rem(left,right)!==3||order!=='LR')throw 'coercion order';
            let mixed=false;
            try{rem(1n,2);}catch(e){mixed=e instanceof TypeError;}
            if(!mixed)throw 'bigint mixing';
            checkEval('passed', "passed");
        

;__ce.end(undefined);
