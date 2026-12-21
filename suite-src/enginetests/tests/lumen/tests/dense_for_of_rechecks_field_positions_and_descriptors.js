/*---
description: lumen tests::dense_for_of_rechecks_field_positions_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function row(n) { return {id:99, meta:{x:n, y:100}}; }
            const a=[row(1), row(2), {meta:{y:100,x:4}, id:99}, row(8)];
            let sum=0, reads=0;
            for (const r of a) sum += r.meta.x;
            const first=sum;
            Object.defineProperty(a[1].meta,'x',{get(){reads++;return 20}});
            sum=0;
            for (const r of a) sum += r.meta.x;
            checkEval([first,sum,reads].join(','), "15,33,1");
        

;__ce.end(undefined);
