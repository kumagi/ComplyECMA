/*---
description: lumen jit::x64::array_loop::packed_inputs_and_narrowing_stores_run_in_source_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fill(a,b,n) {
            for(let j=0;j<n;j++) a[j]=b[j]=16777217;
        }
        function convert(src) {
            let out=[];
            for(let j=0;j<src.length;j++)out[j]=src[j]-16777216;
            return out;
        }
        function sum(a) {
            let s=0;
            for(let j=0;j<a.length;j++)s+=a[j];
            return s;
        }
        let x=new Float64Array(1024),y=new Float32Array(1024);
        fill(x,y,1024);
        let data=convert(x);
        if(y[333]!==16777216 || sum(data)!==1024) throw 1;
        let reads=0;
        Object.defineProperty(data,1022,{get(){reads++; data[1023]=91;return 4;}});
        if(sum(data)!==1117 || reads!==1) throw 2;
        checkEval("passed", "passed");
    

;__ce.end(undefined);
