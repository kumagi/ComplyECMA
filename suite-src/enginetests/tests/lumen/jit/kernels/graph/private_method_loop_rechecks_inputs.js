/*---
description: lumen jit::kernels::graph::tests::private_method_loop_rechecks_inputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var settings={seed:9}, size=4;
        function Item(v){this.step=v}
        function Batch(){this.items=new Array(size)}
        Batch.prototype.step=function(){
            var n=settings.seed;
            for(var i=0;i<this.items.length;i++){
                n=((n>>1) ^ (n&1)) | 2;
                this.items[i]=new Item(n);
            }
            return this.items[0].step
        };
        function compute(){var batch=new Batch();return batch.step()}
        for(var warm=0;warm<12;warm++)compute();
;
checkEval(settings.seed=-8, "-8");
checkEval(size=17, "17");
size=1;checkEval(settings.seed=4, "4");
Object.defineProperty(Batch.prototype,'step',{writable:false})
;
Object.defineProperty(Batch.prototype,'step',{value:function(){return 77},writable:true})
;
checkEval(compute(), "77");

;__ce.end(undefined);
