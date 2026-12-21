/*---
description: lumen bytecode::map_literal::tests::map_reloads_captures_and_declines_observable_operations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check() {
                let bias = 2, reads = 0;
                const rows = Array.from({length:64}, (_,i)=>i);
                const make = x => ({x, nested:{y:x * 2 + bias - 1}});
                const first = rows.map(make);
                bias = 10;
                const second = rows.map(make);
                second[1].nested.y = 0;
                if (first[1].nested.y !== 3 || second[2].nested.y !== 13 ||
                    first[0] === second[0] || first[0].nested === second[0].nested) throw 1;
                Object.defineProperty(rows, 1, {get(){ reads++; bias=20; return 1; }, configurable:true});
                const third = rows.map(make);
                if (reads !== 1 || third[0].nested.y !== 9 || third[1].nested.y !== 21) throw 2;
                delete rows[1];
                if (1 in rows.map(make)) throw 3;
                rows[1] = 1;
                bias = {valueOf(){reads++;return 7;}};
                const fourth = rows.map(make);
                if (reads !== 65 || fourth[2].nested.y !== 10) throw 4;
                return 'ok';
            }
            checkEval(check(), "ok");
        

;__ce.end(undefined);
