/*---
description: lumen jit::x64::array_loop::dense::tests::preserve_sequential_dependencies_and_negative_zero
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n    function prefix(a,n,m){\n        var i,j,w,x,y,z;\n        for(i=0;i<n;i++){\n            w=0;x=0;y=0;z=0;\n            for(j=0;j<m;j++){\n                w+=a[j*4];x+=w+a[j*4+1];y+=x+a[j*4+2];z+=y+a[j*4+3];\n            }\n        }\n        return [w,x,y,z];\n    }\n    if(prefix([1,2,3,4,5,6,7,8],2,2).join()!==\"6,15,28,46\")throw 1;\n    function negate(a,n,m){\n        for(var i=0;i<n;i++)for(var j=0;j<m;j++)a[j]=a[j]*-1;\n        return a;\n    }\n    var a=[0,-0,1.5,Infinity];\n    negate(a,3,4);\n    if(1/a[0]!==-Infinity || 1/a[1]!==Infinity || a[2]!==-1.5 || a[3]!==-Infinity)throw 2;\n    "), "undefined");

;__ce.end(undefined);
