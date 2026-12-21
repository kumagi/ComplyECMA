/*---
description: lumen jit::x64::array_loop::scaled_fields_check_ranges_and_refresh_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function gather(o,a,k) {
            var t=0;
            for(var j=0;j<a.length;j++) t+=o.data[j*k]*a[j];
            return t;
        }
        var a=[],b=[],o={data:b};
        for(var i=0;i<64;i++){a.push(1); b.push(i,i);}
;

        if(gather(o,a,2)!==2016 || gather(o,a,0)!==0)throw 1;
;
checkEval((0, eval)("\n        o.data=a;\n        if(gather(o,a,1)!==64 || !Number.isNaN(gather(o,a,2)))throw 2;\n        var count=0;\n        if(gather({get data(){count++;return a}},a,1)!==64||count!==64)throw 3;\n        count=0;\n        if(gather(o,a,{valueOf(){count++;return 1}})!==64||count!==64)throw 4;\n        if(!Number.isNaN(gather(o,a,.5))||!Number.isNaN(gather(o,a,4294967295))) throw 5;\n        delete a[16];\n        if(!Number.isNaN(gather(o,a,1)))throw 6;\n        Object.defineProperty(a,\"16\",{get(){throw 42}});\n        try{gather(o,a,1);throw 7}catch(x){if(x!==42)throw x}\n    "), "undefined");

;__ce.end(undefined);
