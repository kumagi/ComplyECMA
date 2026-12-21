/*---
description: lumen jit::x64::array_loop::scaled_reads_account_for_every_induction_step
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function gather(o,k,n) {
            var i=0,t=0;
            while(i<n) {
                t+=o.data[i*k];
                i++;
                i++;
            }
            return t;
        }
        var a=[];
        for(var j=0;j<256;j++) a.push(j);
;
if(gather({data:a},2,127)!==8064)throw 1;
;
checkEval((0, eval)("\n        if(!Number.isNaN(gather({data:a},2,129)))throw 2;\n        if(gather({data:new Uint16Array(a)},2,127)!==8064)throw 3;\n        if(gather({data:[1,2,3,4,5]},2,3)!==6)throw 4;\n        "), "undefined");

;__ce.end(undefined);
