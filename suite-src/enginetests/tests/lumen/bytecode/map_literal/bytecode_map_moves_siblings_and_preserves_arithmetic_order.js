/*---
description: lumen bytecode::map_literal::tests::bytecode_map_moves_siblings_and_preserves_arithmetic_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const input = Array.from({length:64}, (_, i) => i);
            const make = x => ({left:{a:x+1}, right:{b:{v:1e20+x-1e20}}, z:x*2});
            const a = input.map(make);
            const b = input.map(make);
            a[3].left.a=42;
            b[3].right.parent=b; $262.gc();
            if (b[3].right.parent!==b || b.length!==64 || Object.keys(b).length!==64) throw 5;
            const d=Object.getOwnPropertyDescriptor(b,"length");
            if (!d.writable || d.enumerable || d.configurable) throw 6;
            checkEval([b[3].left.a,b[3].right.b.v,b[3].z,a[3].right.b===b[3].right.b].join(','), "4,0,6,false");
        

;__ce.end(undefined);
