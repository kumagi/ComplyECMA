/*---
description: lumen decline_before_any_store_and_preserve_special_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function add(a,b,n) {
            for(let i=0;i<=n;i++) a[i]+=b[i]*2;
        }
        let a=[], b=[], hits=0;
        for(let i=0;i<128;i++) { a.push(-0); b.push(-0); }
        b[19]=NaN;
        add(a,b,127);
        let result=[1/a[5],Number.isNaN(a[19])];
        Object.defineProperty(b,45,{get(){hits++;return 3;}});
        delete b[81];
        add(a,b,130);
        let t=new Float64Array(128);
        add(t,b,127);
        checkEval([result,hits,a[45],a[81],a.length,t[45],t[81]].join('/'), "-Infinity,true/2/6/NaN/131/6/NaN");
    

;__ce.end(undefined);
