/*---
description: lumen jit::kernels::graph::tests::sized_arrays_clear_holes_and_reject_non_lengths
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function compute(n){
            var xs=new Array(n);
            for(var i=1;i<n;i++)xs[i]=i;
            xs.push(42);
            if(xs.pop()!=42)return -1;
            return xs[0]
        }
        compute(3);
;
checkEval(Array.prototype[0]=17, "17");
checkEval(compute(2), "17");

;__ce.end(undefined);
