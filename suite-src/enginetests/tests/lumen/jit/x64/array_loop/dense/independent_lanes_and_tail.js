/*---
description: lumen jit::x64::array_loop::dense::tests::independent_lanes_and_tail
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function sum(data,w,n,m){
        var a,b,c,d,i,j;
        for(i=0;i<n;i++){
            a=0;b=0;c=0;d=0;
            for(j=0;j<m;j++){
                a+=data[j*4]*w[j];
                b+=data[j*4+1]*w[j];
                c+=data[j*4+2]*w[j];
                d+=data[j*4+3]*w[j];
            }
        }
        return [d,a,c,b];
    }
    var data=[1,2,4,8,16,32,64,128],w=[0.5,-0.25];
    if(sum(data,w,2,2).join()!=="-28,-3.5,-14,-7")throw 1;
;
checkEval((0, eval)("\n    data.pop();\n    if(sum(data,w,1,2).join()!==\"NaN,-3.5,-14,-7\")throw 2;\n    if(sum(data,w,0,2).join()!==\",,,\")throw 3;\n    "), "undefined");

;__ce.end(undefined);
