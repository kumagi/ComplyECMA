/*---
description: lumen tests::array_map_keeps_cycles_alive_across_gc_and_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const rows=Array.from({length:64}, (_,i)=>i);
            const out=rows.map((v,k,src)=>{
                if(k===30) { delete src[32]; $262.gc(); }
                if(k===40) $262.gc();
                const row={v};
                row.self=row;
                return row;
            });
            $262.gc();
            const d=Object.getOwnPropertyDescriptor(out, '31');
            checkEval([out.length, out[0].self===out[0], out[31].self.v, 32 in out,
             out[33].self.v, d.writable, d.enumerable, d.configurable].join(','), "64,true,31,false,33,true,true,true");
        

;__ce.end(undefined);
