/*---
description: lumen jit::x64::array_loop::affine_reverse_and_dynamic_offsets
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

     function backwards(a,n,offset){
        while(--n>=0)a[n]=a[n+offset]+1;
        return n;
     }
     function shift(a,b,start,limit){
        var i=start;
        while(i<limit.end){
            b[i-start]=a[i]*2;
            ++i;
        }
        return i;
     }
     var a=[0,0,0,0,1];
;

    if(backwards(a,4,1)!==-1||a.join()!=='5,4,3,2,1')throw 1;
    if(shift(a,a,1,{end:5})!==5||a.join()!=='8,6,4,2,1')throw 2;
;
checkEval((0, eval)("\n    var calls=0;\n    shift(a,a,3,{get end(){calls++;return 5}});\n    if(calls!==3)throw 3;\n "), "undefined");

;__ce.end(undefined);
