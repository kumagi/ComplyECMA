/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_nested_target_survives_rhs_reentry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function write(a,b,k) {
                'use strict';
                a.pos.x=b.pos.x*k;
                a.pos.y=b.pos.x+k;
            }
            let p={x:1,y:2},a={pos:p},b={pos:p},log=[];
            for(let i=0;i<300;i++){
                p.x=2;write(a,b,2);
                if(p.x!==4||p.y!==6)throw i;
            }
            b.pos={get x(){log.push("read");a.pos={x:0,y:1};return 5}};
            write(a,b,3);
            log.push(p.x,a.pos.y);
            Object.freeze(a.pos);
            try{write(a,b,3)}catch(e){log.push(e.name)}
            checkEval(log.join(','), "read,read,15,1,read,TypeError");
        

;__ce.end(undefined);
