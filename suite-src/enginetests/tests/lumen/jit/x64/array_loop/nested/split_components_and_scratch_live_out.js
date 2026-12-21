/*---
description: lumen jit::x64::array_loop::nested::split_components_and_scratch_live_out
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function adjust(a,b,n,m){
            var i=0,j=0,k=0,t=0,x,y,v;
            while(k<m){
                t=n;
                while(--t>=0){
                    v=a[i++];
                    x=(v>>5)<<5;
                    y=v&31;
                    b[j++]=(x+y)*3+(x+y)*5;
                }
                k++;
            }
            return [x,y,v,t,i,j,b.join()].join('/');
        }
;

        var a=[12,45,67,101,5,95];
        if(adjust(a,a,3,2)!=='64/31/95/-1/6/6/96,360,536,808,40,760')throw 1;
;
checkEval((0, eval)("\n        var b=[1,2,3,2147483647,5,6];\n        if(adjust(b,b,3,2)!=='0/6/6/-1/6/6/8,16,24,17179869176,40,48')throw 2;\n    "), "undefined");

;__ce.end(undefined);
