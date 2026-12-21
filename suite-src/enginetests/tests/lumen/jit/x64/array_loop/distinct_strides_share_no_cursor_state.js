/*---
description: lumen jit::x64::array_loop::distinct_strides_share_no_cursor_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function three(a,b,c,x,y,z,n) {
            var sum=0;
            for(var j=0;j<n;j++)
                sum+=a[x*j]+b[y*j]+c[z*j]+a[x*j];
            return sum;
        }
        function four(a,x,y,z,w,n) {
            var sum=0;
            for(var j=0;j<n;j++)
                sum+=a[x*j]+a[y*j]+a[z*j]+a[w*j];
            return sum;
        }
        var a=[];for(var i=0;i<256;i++)a.push(i);
;
checkEval((0, eval)("\n        if(three(a,a,a,2,1,3,64)!==2016*8)throw 1;\n        if(four(a,2,1,3,4,64)!==2016*10)throw 2;\n    "), "undefined");

;__ce.end(undefined);
