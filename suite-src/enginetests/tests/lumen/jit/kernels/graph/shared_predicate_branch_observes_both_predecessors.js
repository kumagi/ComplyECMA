/*---
description: lumen jit::kernels::graph::tests::shared_predicate_branch_observes_both_predecessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var options={off:0};
        function Switch(x){this.x=x}
        Switch.prototype.active=function(){return this.x!=options.off};
        function compute(n){
            var first=new Switch(1),second=new Switch(0),total=0;
            for(var i=0;i<n;i++){
                var s=first;
                if(i&1)s=second;
                if(s!=second && s.active())total++;
            }
            return total
        }
        for(var warm=0;warm<150;warm++)compute(5)
;
checkEval(options.off=1, "1");
options.off={valueOf:function(){throw 42}}
;
checkEval((0, eval)("try{compute(19)}catch(e){e}"), "42");

;__ce.end(undefined);
