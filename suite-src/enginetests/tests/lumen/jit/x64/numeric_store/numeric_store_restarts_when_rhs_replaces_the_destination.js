/*---
description: lumen jit::x64::numeric_store::tests::numeric_store_restarts_when_rhs_replaces_the_destination
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function add(dst, rhs) { dst.x += rhs.n * 2; }
            let dst={x:0}, rhs={n:1}, log=[];
            for (let i=0; i<500; ++i) add(dst,rhs);
            Object.defineProperty(rhs,"n",{get(){
                log.push("rhs");
                delete dst.x;
                for (let i=0; i<20; ++i) dst["p"+i]=i;
                Object.defineProperty(dst,"x",{
                    set(v){ log.push(v); },
                    get(){ throw "second read"; }
                });
                return 7;
            }});
            add(dst,rhs);
            checkEval(log.join("/"), "rhs/1014");
        

;__ce.end(undefined);
