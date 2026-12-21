/*---
description: lumen jit::x64::array_loop::dense::tests::strided_reads_on_interior_and_boundary_paths
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n    function rows(a,n,width,offset){\n        var total=0;\n        for(var y=0;y<n;y++){\n            for(var x=0;x<width;x++){\n                if(x+offset<0 || x+offset>=width)continue;\n                total+=a[(width-1-x-offset)*2]+a[(width-1-x-offset)*2+1];\n            }\n        }\n        return total;\n    }\n    var values=[1,2,3,4,5,6];\n    if(rows(values,2,3,0)!==42)throw 1;\n    if(rows(values,2,3,-1)!==36)throw 2;\n    if(rows(values,2,3,1)!==20)throw 3;\n    if(rows(values,2,0,0)!==0)throw 4;\n    "), "undefined");

;__ce.end(undefined);
