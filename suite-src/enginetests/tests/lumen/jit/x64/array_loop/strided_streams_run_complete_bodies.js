/*---
description: lumen jit::x64::array_loop::strided_streams_run_complete_bodies
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function convert(a,b,n) {
            var i=0,j=0;
            while (i<n) {
                b[i++]=a[j]+1;
                b[i++]=a[j++]+2;
                i++;
            }
            return [i,j,b[i-3],b[i-2],b[i-1]].join(",");
        }
        var a=new Uint8Array(200),b=new Int16Array(600);
        a[199]=17;
        checkEval(convert(a,b,598), "600,200,18,19,0");
    

;__ce.end(undefined);
