/*---
description: lumen fast_predicates_keep_coercions_and_instance_overrides
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function C(){}
        let item=new C(), calls=0;
        function check(a,b){
            let score=0;
            if (a===b) score+=1;
            if (a!==b) score+=2;
            if (a==b) score+=4;
            if (a!=b) score+=8;
            if (!a) score+=16;
            if (!(b instanceof C)) score+=32;
            return score;
        }
        let values=[item, C, undefined, null, true, false, 0, 1n, NaN, '', '1',
            {valueOf(){calls++;return 1;}}, Symbol('x')];
        let out=[];
        for(let a of values)for(let b of values)out.push(check(a,b));
        C.prototype={};
        out.push(check(item,item),check(item,new C()));
        Object.defineProperty(C,Symbol.hasInstance,{value(x){calls++;return x===item;}});
        out.push(check(item,item),check(item,new C()),calls);
        checkEval(out.join(','), "5,42,42,42,42,42,42,42,42,42,42,42,42,10,37,42,42,42,42,42,42,42,42,42,42,42,26,58,53,54,58,58,58,58,58,58,58,58,58,26,58,54,53,58,58,58,58,58,58,58,58,58,10,42,42,42,37,42,42,38,42,42,38,38,42,26,58,58,58,58,53,54,58,58,54,58,58,58,26,58,58,58,58,54,53,58,58,54,58,58,58,10,42,42,42,38,42,42,37,42,42,38,38,42,26,58,58,58,58,58,58,58,58,58,58,58,58,26,58,58,58,58,54,54,58,58,53,58,58,58,10,42,42,42,38,42,42,38,42,42,37,38,42,10,42,42,42,38,42,42,38,42,42,38,37,42,10,42,42,42,42,42,42,42,42,42,42,42,37,37,10,5,42,34");
    

;__ce.end(undefined);
