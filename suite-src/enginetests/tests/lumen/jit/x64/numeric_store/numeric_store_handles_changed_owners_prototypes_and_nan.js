/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_handles_changed_owners_prototypes_and_nan
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function divide(n, d) { this.value /= n.value * d; }
            function scalar(a, old) { old = a.next.value * -2; return old; }
            let a={value:16, next:{value:1}}, b={value:2}, log=[];
            for (let i=0; i<500; ++i) {
                a.value=16; divide.call(a,b,2);
                if (a.value!==4 || scalar(a,i)!==-2) throw 'numeric';
            }
            a.value=0; divide.call(a,b,0);
            log.push(Number.isNaN(a.value));
            a.next.value=0;
            log.push(Object.is(scalar(a,{}),-0));
            a.value=8;
            b=new Proxy(b,{get(o,k){log.push(k); a.value=20; return o[k];}});
            divide.call(a,b,1);
            log.push(a.value);
            delete a.value;
            Object.setPrototypeOf(a,{value:16});
            divide.call(a,{value:4},2);
            log.push(a.value, Object.hasOwn(a,'value'));
            checkEval(log.join('/'), "true/true/value/4/2/true");
        

;__ce.end(undefined);
