/*---
description: lumen changing_limit_and_dynamic_coercion_use_normal_execution
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function run(x,n) {
            let s=0;
            for(let i=0;i<n;i++) {
                s+=x[i];
                n=n-1;
            }
            return s;
        }
        function read(x,n) {
            let s=0;
            for(let i=0;i<n;i++) s+=x[i];
            return s;
        }
        let a=[], hits=0;
        for(let i=0;i<100;i++) a.push(i);
        let n={ valueOf(){hits++;return 100;} };
        checkEval([run(a,100),read(a,100),read(a,n),hits].join('/'), "1225/4950/4950/101");
    

;__ce.end(undefined);
