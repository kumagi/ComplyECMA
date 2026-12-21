/*---
description: lumen jit::x64::numeric_store::tests::warmed_fields_recheck_descriptors_and_new_roots
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function project(a,b) {
                var x = a.z * b.y + a.y * b.x;
                var y = a.x * b.z + b.x;
                return x + y;
            }
            let a = {x:2, y:3, z:4}, b = {x:7, y:8, z:9}, log = [];
            for(let i=0;i<500;i++)if(project(a,b)!==78)throw i;
            Object.defineProperty(a,'y',{get(){log.push('read');b.x=2;return 3}});
            log.push(project(a,b));
            delete a.x;
            Object.setPrototypeOf(a,{get x(){log.push('proto');throw 9}});
            try{project(a,b)}catch(e){log.push(e)}
            log.push(project({z:1,x:1,y:1},b));
            checkEval(log.join(','), "read,58,read,proto,9,21");
        

;__ce.end(undefined);
