/*---
description: lumen jit::x64::array_loop::indexed::enters_indexed_loop_with_a_branch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function gather(a,map,out,n) {
            var x=0;
            for(var i=0;i<n;i++){
                x=a[map[i]];
                if(x>20) x=x-1;
                out[i]=x*2;
            }
            return out[0];
        }
        var a=[],indices=[],out=[];
        for(var j=0;j<64;j++){a.push(j); indices.push(63-j); out.push(0);}
        checkEval(gather(a,indices,out,64), "124");
    

;__ce.end(undefined);
