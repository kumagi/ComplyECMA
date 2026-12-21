/*---
description: lumen tests::jit_map_unary_arrow_preserves_identity_captures_and_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let calls=0, stop=-1;
            const rows=Array.from({length:64}, (_,i)=>({i}));
            const project=row=>{
                calls++;
                if(row.i===stop) throw row;
                return {row, read:()=>row.i};
            };
            const out=rows.map(project);
            stop=27;
            let caught;
            try { rows.map(project); } catch(e) { caught=e; }
            $262.gc();
            checkEval([out[0].row===rows[0], out[42].read(), caught===rows[27], calls].join(','), "true,42,true,92");
        

;__ce.end(undefined);
