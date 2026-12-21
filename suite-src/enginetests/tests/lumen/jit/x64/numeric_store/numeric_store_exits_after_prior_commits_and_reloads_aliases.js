/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_exits_after_prior_commits_and_reloads_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function step(a,b,k) {
                'use strict';
                let t=b.child.x*k;
                a.x+=t*k;
                a.y=b.child.x*k + t;
                t=a.y*b.child.x;
                a.z=t+b.late*k;
                return a.z;
            }
            let a={x:1,y:2,z:3},b={child:a,late:4},log=[];
            for(let i=0;i<500;i++){
                a.x=1;
                if(step(a,b,2)!==68)throw 'alias';
            }
            Object.defineProperty(b,'late',{get(){
                log.push(a.x,a.y);
                a.y=0;
                throw 33;
            }});
            a.x=2;
            try{step(a,b,2)}catch(e){log.push(e)}
            Object.defineProperty(a,'y',{writable:false});
            a.x=3;
            try{step(a,b,2)}catch(e){log.push(e.name,a.x)}
            checkEval(log.join(','), "10,24,33,TypeError,15");
        

;__ce.end(undefined);
