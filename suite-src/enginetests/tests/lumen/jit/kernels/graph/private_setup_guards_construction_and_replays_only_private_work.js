/*---
description: lumen jit::kernels::graph::tests::private_setup_guards_construction_and_replays_only_private_work
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Line(q){this.q=q}
        function compute(n, factor){
            var a=new Array();
            for(var i=0;i<n;i++)a.push(new Line(i));
            var sum=0;
            for(var j=0;j<n;j++)sum=sum+a[j].q*factor;
            return sum
        }
        for(var warm=0;warm<150;warm++)compute(12,3)
;
var writes=0;Object.defineProperty(Line.prototype,'q',{set:function(x){writes++;throw x}})
;
checkEval((0, eval)("try{compute(50,2)}catch(x){x+'/'+writes}"), "0/1");

;__ce.end(undefined);
