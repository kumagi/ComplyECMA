/*---
description: lumen remainder_keeps_signed_zero_and_coercion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function rem(x,y) { return x%y; }
        for (let i=0;i<300;i++) if (rem(i,2)!==(i&1)) throw Error('integer');
        if (!Object.is(rem(-4,2),-0) || !Object.is(rem(-0,3),-0) ||
            !Number.isNaN(rem(1,0)) || !Number.isNaN(rem(Infinity,1)) ||
            rem(-1.5,Infinity)!==-1.5 || rem(5.25,2)!==1.25) throw Error('number');
        let log='';
        let x={valueOf(){log+='x';return 5}}, y={valueOf(){log+='y';return 3}};
        if (rem(x,y)!==2 || log!=='xy' || rem(7n,4n)!==3n) throw Error('coercion');
        let threw=false;
        try { rem(2n,1); } catch(e) { threw=e instanceof TypeError; }
        if (!threw) throw Error('mixed');
        checkEval('passed', "passed");
        

;__ce.end(undefined);
