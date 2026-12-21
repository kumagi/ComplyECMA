/*---
description: lumen jit::x64::array_loop::dense::tests::integer_inputs_and_counters_in_double_expressions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n    function weighted(a,n,m) {\n        var i,j,sum=0;\n        for(i=0;i<n;i++)for(j=0;j<m;j++)sum+=a[i*m+j]*j/m;\n        return sum;\n    }\n    if(weighted([3.5,2,1,5],2,2)!==3.5)throw 1;\n    "), "undefined");

;__ce.end(undefined);
