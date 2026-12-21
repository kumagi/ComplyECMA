/*---
description: lumen stack_receiver_store_rechecks_coercion_and_clamping
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function put(box,i,x){return box.view[i]=x}
        function drop(box,i,x){box.view[i]=x}
        let a=new Uint8ClampedArray(4), b=new Int16Array(4), current=a;
        let gets=0, conversions=0, box={get view(){gets++; return current}};
        let out=[];
        for(let n=0;n<16;n++){
            current=n%3 ? a : b;
            for(let x of [-0,NaN,Infinity,-Infinity,0.5,1.5,2.5,254.5,255.5,-1.5,2**63+4096]){
                let v=put(box,0,x);
                drop(box,1,x);
                out.push(Object.is(v,x),current[0],current[1]);
            }
        }
        current=a;
        let v={valueOf(){conversions++;current=b;return 8.5}};
        out.push(put(box,2,v)===v,a[2],b[2]);
        try{drop(box,3,{valueOf(){throw Error("coerce")}})}catch(e){out.push(e.message)}
        out.push(gets,conversions);
        checkEval(out.join(","), "true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,255,255,true,0,0,true,0,0,true,2,2,true,2,2,true,254,254,true,255,255,true,0,0,true,255,255,true,0,0,true,0,0,true,0,0,true,0,0,true,0,0,true,1,1,true,2,2,true,254,254,true,255,255,true,-1,-1,true,4096,4096,true,8,0,coerce,354,1");
    

;__ce.end(undefined);
