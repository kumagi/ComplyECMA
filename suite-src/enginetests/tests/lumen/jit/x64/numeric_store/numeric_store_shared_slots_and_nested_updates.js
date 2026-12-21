/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_shared_slots_and_nested_updates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function step(a, v) {
                'use strict';
                v = v.x + v.y;
                a.pos.inner.x -= v * 2;
                a.pos.inner.y += v;
                return v;
            }
            let p={x:5,y:1}, a={pos:{inner:p}}, log=[];
            for(let i=0;i<300;i++){
                p.x=5;p.y=1;
                if(step(a,p)!==6 || p.x!==-7 || p.y!==7)throw i;
            }
            Object.defineProperty(p,'y',{get(){log.push('get');return 3},
                set(x){log.push(x)}});
            log.push(step(a,{x:1,y:2}),p.x);
            let saved=a.pos;
            Object.defineProperty(a,'pos',{get(){log.push('pos');return saved}});
            log.push(step(a,{x:4,y:5}),p.x);
            Object.freeze(p);
            try{step(a,{x:0,y:0})}catch(e){log.push(e.name)}
            checkEval(log.join(','), "get,6,3,-13,pos,pos,get,12,9,-31,pos,TypeError");
        

;__ce.end(undefined);
