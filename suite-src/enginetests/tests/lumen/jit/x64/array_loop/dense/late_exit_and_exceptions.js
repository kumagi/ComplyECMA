/*---
description: lumen jit::x64::array_loop::dense::tests::late_exit_and_exceptions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function update(a,b,n,m){
        var x,y;
        for(y=0;y<n;y++){
            for(x=0;x<m;x++)a[x]=a[x]+b[y][x];
        }
        return a;
    }
    var a=[1,2],b=[[0.5,1],[1,0.5]];
    if(update(a,b,2,2).join()!=="2.5,3.5")throw 1;
;
checkEval((0, eval)("\n    // Miss after speculative stores. Replay must not apply them twice.\n    update(a,b,1,3);\n    if(a.join()!==\"3,4.5,NaN\")throw 2;\n    var calls=0, token={};\n    b[0][1]={valueOf:function(){calls++;throw token}};\n    try {update(a,b,1,2);throw 3} catch(e){if(e!==token)throw e}\n    if(calls!==1 || a.join()!==\"3.5,4.5,NaN\")throw 4;\n    var dst=[4,7];\n    Object.defineProperty(dst,0,{writable:false});\n    update(dst,[[1,1]],1,2);\n    if(dst.join()!==\"4,8\")throw 5;\n    "), "undefined");

;__ce.end(undefined);
