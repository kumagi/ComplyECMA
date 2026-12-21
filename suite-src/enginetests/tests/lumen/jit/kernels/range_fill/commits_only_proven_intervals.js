/*---
description: lumen jit::kernels::range_fill::commits_only_proven_intervals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fill(n) {
            var i=0;
            for(; i<n; i++) {
                if(i<177.5) this.out[i]=this.a;
                else if(i<=300) this.out[i]=this.flag?this.b:this.a;
                else this.out[i]=this.c;
            }
            return i;
        }
        let proto={a:{},b:function(){},fill};
        let x=Object.create(proto);
        x.out=[]; x.flag=true;
        let reads=0;
        Object.defineProperty(x,'c',{get(){
            if(this.out.length!==301+reads++) throw 'order';
            return this.out;
        }});
        if(x.fill(412)!==412 || reads!==111 || x.out.length!==412 ||
            x.out[177]!==proto.a || x.out[178]!==proto.b || x.out[300]!==proto.b ||
            x.out[301]!==x.out) throw 'identity';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
