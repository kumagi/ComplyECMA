/*---
description: lumen jit::x64::array_loop::dense::tests::matrix_and_method_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function blend(dst,rows,n,k){
        var i,j,total;
        for(i=0;i<n;i++){
            total=0;
            for(j=1-k;j<k;j++){
                if(i+j<0 || i+j>=n)continue;
                total+=dst[i+j]*rows[i][Math.abs(j)];
            }
            dst[i]=total;
        }
        return [i,j,total,dst];
    }
    var row=[1,0.5], rows=[row,row,row], data=[2,4,8];
    var result=blend(data,rows,3,2);
    if(result[3]!==data || data.join()!=="4,10,13")throw 1;
    if(blend(data,rows,0,2).slice(0,3).join()!=="0,,")throw 2;
    row[1]=0;
    if(blend(data,rows,3,2)[2]!==13)throw 3;
;
checkEval((0, eval)("\n    var old=Math.abs,seen=0;\n    Math.abs=function(n){seen++;return old(n)};\n    blend(data,rows,3,2);\n    if(seen!==7)throw 4;\n    Math.abs=old;\n    var alias=[1,2];\n    blend(alias,[alias,alias],2,2);\n    if(alias.join()!==\"5,20\")throw 5;\n    var reads=0;\n    Object.defineProperty(row,1,{get:function(){reads++;return 0}});\n    blend(data,rows,3,2);\n    if(reads!==4)throw 6;\n    "), "undefined");

;__ce.end(undefined);
