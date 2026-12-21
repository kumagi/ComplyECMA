/*---
description: lumen jit::x64::array_loop::nested::nested_arrays
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

 function mix(a,b,n,m){
     var i=0,j,x;
     while(i<n){
         j=0;
         while(j<m){
             x=(a[j]&255)+i;
             b[j]=x;
             ++j;
         }
         ++i;
     }
     return x;
 }
 var a=[1,2,3,4], b=[0,0,0,0];
;

 if(mix(a,b,4,4)!==7||b.join()!=="4,5,6,7")throw 1;
 if(mix(a,a,4,4)!==10||a.join()!=="7,8,9,10")throw 2;
 if(mix(a,b,0,4)!==undefined)throw 3;
;
checkEval((0, eval)("\n // Late failure must leave the original input untouched on restart.\n if(mix(a,a,2,5)!==1||a.join()!==\"8,9,10,11,1\")throw 4;\n let reads=0;\n Object.defineProperty(a,1,{get:function(){++reads;return 9}});\n if(mix(a,b,2,4)!==12||reads!==2)throw 5;\n "), "undefined");

;__ce.end(undefined);
