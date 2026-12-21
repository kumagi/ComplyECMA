/*---
description: lumen tests::jit_math_sqrt_intrinsic_preserves_fallbacks_and_identity_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function root(x){return Math.sqrt(x);}
             var original=Math.sqrt, holder={sqrt:original};
             function viaHolder(x){return holder.sqrt(x);}
             for(var i=0;i<600;i++){root(i);viaHolder(i);}
             var coercions=0, object={valueOf:function(){coercions++;return 25;}};
             var before=[root(81),1/root(-0),Number.isNaN(root(-1)),
                         root('16'),root(object),coercions,viaHolder(49)].join(':');
             Math.sqrt=function(x){return x+1;};
             checkEval(before+':'+root(4), "9:-Infinity:true:4:5:1:7:5");

;__ce.end(undefined);
