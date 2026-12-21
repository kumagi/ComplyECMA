/*---
description: lumen jit::x64::array_loop::enters_native_loop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function dot(a,b,n) {
            let s=0;
            for (let i=0;i<n;i++) s+=a[i]*b[i];
            return s;
        }
        let a=[];
        for(let i=0;i<256;i++) a.push(i);
        checkEval(dot(a,a,256), "5559680");
    

;__ce.end(undefined);
