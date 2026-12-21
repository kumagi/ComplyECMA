/*---
description: lumen tests::jit_function_apply_forwards_dense_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function sum(a,b,c){ return this.bias+a+b+c; }
             var recv={bias:10};
             function forward(){ return sum.apply(recv, arguments); }
             var n=0;
             for(var i=0;i<600;i++) n=forward(i,2,3);
             Object.defineProperty(Object.prototype,'1',
               {get:function(){return 20}, configurable:true});
             function holey(){ delete arguments[1]; return sum.apply(recv,arguments); }
             var h=holey(1,2,3);
             delete Object.prototype['1'];
             checkEval(n+':'+h, "614:34");

;__ce.end(undefined);
