/*---
description: lumen jit::kernels::graph::tests::inherited_setter_forces_fallback
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var count=0; function Boxed(i){this.x=i}
        function compute(n){
            var x=new Boxed(n);
            for(var j=0;j<n;j++)x.x=j;
            return x.x
        }
        for(var warm=0;warm<150;warm++)compute(4);
;
Object.defineProperty(Boxed.prototype,'x',{set:function(){count++}})
;
compute(7); checkEval(count, "8");

;__ce.end(undefined);
