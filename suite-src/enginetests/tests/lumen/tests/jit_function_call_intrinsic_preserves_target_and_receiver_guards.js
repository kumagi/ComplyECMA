/*---
description: lumen tests::jit_function_call_intrinsic_preserves_target_and_receiver_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function target(x){this.sum+=x;return this;}
             function via(f,t,x){return f.call(t,x);}
             function target2(x,y){this.sum+=x*y;return this;}
             function via2(f,t,x,y){return f.call(t,x,y);}
             var box={sum:0}, same=true;
             for(var i=0;i<700;i++) same=same&&(via(target,box,1)===box);
             var pair={sum:0}, pairSame=true;
             for(var i=0;i<700;i++) pairSame=pairSame&&(via2(target2,pair,2,3)===pair);

             function closure(seed){return function(x){this.sum+=seed+x;return this;};}
             var closed=closure(3), cbox={sum:0};
             var cv=via(closed,cbox,4)===cbox;

             function boom(x){throw x;}
             var thrown=-1;
             try{via(boom,box,91);}catch(e){thrown=e;}

             var own=function(x){return x;};
             own.call=function(t,x){return t.base+x+100;};
             var overridden=via(own,{base:5},6);

             var trapCount=0;
             var prox=new Proxy(function(x){return x;},{
               apply:function(t,receiver,args){trapCount++;return receiver.base+args[0];}
             });
             var proxyValue=via(prox,{base:8},9);
             checkEval([same,box.sum,pairSame,pair.sum,cv,cbox.sum,thrown,
              overridden,proxyValue,trapCount].join(':'), "true:700:true:4200:true:7:91:111:17:1");

;__ce.end(undefined);
