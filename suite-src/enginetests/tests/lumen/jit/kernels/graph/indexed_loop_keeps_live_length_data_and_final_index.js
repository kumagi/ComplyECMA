/*---
description: lumen jit::kernels::graph::tests::indexed_loop_keeps_live_length_data_and_final_index
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Queue(){this.data=new Array()}
        Queue.prototype.size=function(){return this.data.length};
        Queue.prototype.at=function(k){return this.data[k]};
        Queue.prototype.add=function(value){this.data.push(value)};
        function compute(n){
            var q=new Queue(),alias=q,total=0;
            q.add(1);
            for(var i=0;i<q.size();i++){
                var v=q.at(i);
                if(v<n)alias.add(v+1);
                total=total+v
            }
            return total+i
        }
        for(var warm=0;warm<150;warm++)compute(9)
;
Queue.prototype.at=function(k){return this.data[k]+1}
;
checkEval(compute(7), "24");

;__ce.end(undefined);
