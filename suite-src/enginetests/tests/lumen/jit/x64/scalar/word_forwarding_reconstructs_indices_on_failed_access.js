/*---
description: lumen jit::x64::scalar::tests::word_forwarding_reconstructs_indices_on_failed_access
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var a=new Int32Array([0,1,2,3,4,5,6,7]);
            function probe(i,seed){
                var v=a[0];
                seed=(i+v)|0;
                seed=seed<<2;
                seed=seed>>1;
                seed=seed>>>0;
                var x=a[seed];
                seed=seed^2;
                seed=seed>>1;
                var y=a[seed];
                return [x,y,seed].join(',');
            }
            for(var i=0;i<500;++i)probe(i&3,0);
            var log=[];
            for(var n of [-1,0,3,4,5,NaN,2147483647,2**65,'2']){
                log.push(probe(n,{}),probe(n,1));
            }
            a=new Proxy(a,{get(t,k){log.push(k);return t[k];}});
            log.push(probe(-1,3));
            checkEval(log.join('|'), ",,-2|,,-2|0,1,1|0,1,1|6,2,2|6,2,2|,5,5|,5,5|,4,4|,4,4|0,1,1|0,1,1|,,-2|,,-2|0,1,1|0,1,1|,,21|,,21|0|4294967294|-2|,,-2");
        

;__ce.end(undefined);
