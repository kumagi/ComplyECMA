/*---
description: lumen jit::x64::array_loop::countdown_enters_at_header_with_uninitialized_scratch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[]; for(var k=0;k<64;k++) a.push(k);
;

        function mask(a,n) {
            var i=0,j=0,x;
            while (--n>=0) {
                x=a[i++]|0;
                a[j++]=(x<<1)&31;
            }
        }
        checkEval(mask(a,64), "undefined");
    

;__ce.end(undefined);
