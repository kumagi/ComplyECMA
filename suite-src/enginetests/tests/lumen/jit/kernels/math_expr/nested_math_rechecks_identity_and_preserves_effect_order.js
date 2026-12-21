/*---
description: lumen jit::kernels::math_expr::nested_math_rechecks_identity_and_preserves_effect_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function calc(x){return Math.floor(2 + Math.sqrt(x) * 1.5)}
        for(let j=0;j<20;j++)if(calc(8)!==6)throw 'arithmetic';
        let calls=0;
        Math.sqrt=function(x){calls++;return x+1};
        if(calc(3)!==8 || calls!==1)throw 'method';
        Object.defineProperty(Math,'floor',{get(){calls++;return x=>x+2}});
        if(calc(3)!==10 || calls!==3)throw 'getter';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
