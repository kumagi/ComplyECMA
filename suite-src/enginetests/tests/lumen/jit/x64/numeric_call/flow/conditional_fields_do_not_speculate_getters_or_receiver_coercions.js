/*---
description: lumen jit::x64::numeric_call::flow::conditional_fields_do_not_speculate_getters_or_receiver_coercions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function take(a,n){ if(a.x<n)return this.y+a.x;return a.z }
        const holder={take:take, y:2}, a={x:1,z:3}, log=[];
        for(let i=0;i<500;i++) {
            if(holder.take(a,2)!==3 || holder.take(a,0)!==3) throw 'hot';
        }
        Object.defineProperty(a,'z',{get(){log.push('z');throw 47}});
        log.push(holder.take(a,4));
        Object.defineProperty(holder,'y',{get(){log.push('y');a.x=6;return 3}});
        log.push(holder.take(a,4));
        try{holder.take(a,4)}catch(e){log.push(e)}
        log.push(holder.take(new Proxy({x:1},{get(o,k){log.push(k);return o[k]}}),4));
        checkEval(log.join(','), "3,y,9,z,47,x,y,x,4");
    

;__ce.end(undefined);
