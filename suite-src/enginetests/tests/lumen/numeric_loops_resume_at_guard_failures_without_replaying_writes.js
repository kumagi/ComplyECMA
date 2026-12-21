/*---
description: lumen numeric_loops_resume_at_guard_failures_without_replaying_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function reduce(o, d) {
            let x = 0;
            for(let j=0; j<o.data.length; ++j) x = (x+o.data[j]) % d;
            return x;
        }
        function overshoot(o, n) {
            let x=0;
            for(let j=0; j<n; ++j) x=x+o.data[j];
            return x;
        }
        function mod(n,d) {
            let x=0;
            for(let i=0; i<n; ++i) x=(x+i)%d;
            return x;
        }
        let o = {data:new Float64Array([1,2,3,4,5,6,7,8,9])};
        for(let k=0;k<200;++k) {
            if(reduce(o,13)!==6 || overshoot(o,9)!==45 || mod(10,13)!==6) throw Error("warm");
        }
        o.data[5]=0.25;
        if(reduce(o,13)!==0.25 || reduce(o,2.5)!==1.75) throw Error("fraction");
        if(!Number.isNaN(overshoot(o,10)) || !Number.isNaN(mod(3,0))) throw Error("bail");
        let gets=0;
        Object.defineProperty(o.data,"length",{get(){++gets;return 3}});
        if(reduce(o,13)!==6 || gets!==4) throw Error("length");
        let calls=0;
        let v = {valueOf(){++calls;return 7}};
        if(mod(10,v)!==3 || calls!==10) throw Error("coercion");
        checkEval("passed", "passed");
        

;__ce.end(undefined);
