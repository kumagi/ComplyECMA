/*---
description: lumen jit::kernels::pair::modular_pair_rechecks_elements_and_both_iterators
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fold(xs,a,b) {
            for (const v of xs) [a,b]=[(a*3+v+1)%113,(a+b*2+v)%113];
            return 1000*a+b;
        }
        function check(xs,a,b) {
            const actual=fold(xs,a,b);
            for (let j=0;j<xs.length;j++) {
                let old=a;
                a=(a*3+xs[j]+1)%113;
                b=(old+b*2+xs[j])%113;
            }
            if(actual!==1000*a+b) throw Error("bad fold");
        }
        const xs=Array.from({length:71},(_,i)=>i);
        for(let k=1;k<32;k++) check(xs,k,11);
        xs[60]=123;
        check(xs,9,11);
        check(xs,-1,8);
        xs[60]=-50;
        check(xs,9,11);
        xs[60]=123;
        let closes=0;
        const proto=Object.getPrototypeOf([].values());
        proto.return=function(){closes++;return {}};
        check(xs,9,11);
        delete proto.return;
        xs[Symbol.iterator]=function(){return [3,4].values()};
        if(fold(xs,8,9)!==fold([3,4],8,9)) throw Error("own iterator");
        delete xs[Symbol.iterator];
        Object.defineProperty(xs,4,{get(){return 42}});
        check(xs,7,8);
        checkEval(closes, "71");
    

;__ce.end(undefined);
