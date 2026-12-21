/*---
description: lumen first_call_field_hints_never_read_a_getter_or_pin_the_argument
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function sum(x,n,reassign) {
            let total=0;
            if(reassign)x=this.other;
            for(let i=0;i<n;i++){
                total+=x.field*2+this.bias;
                if(i===5)this.next(x);
            }
            return total;
        }
        let log=[], other={field:3}, self={other,bias:1,sum,next(x){
            Object.defineProperty(x,'field',{get(){log.push('get');return 8;},configurable:true});
        }};
        let ignored={get field(){throw 'unexpected read';}};
        if(self.sum(ignored,10,true)!==110 || log.length!==4) throw 'guard';
        let p=new Proxy({field:5},{get(t,k){log.push(k);return t[k];}});
        if(self.sum(p,3,false)!==33 || log.length!==7)throw 'proxy';
        let first={field:6};
        if(self.sum(first,10,false)!==146 || log.length!==11)throw 'transition';
        checkEval('passed', "passed");
        

;__ce.end(undefined);
