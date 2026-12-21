/*---
description: lumen bytecode::map_literal::tests::record_batch_survives_collection_between_rows
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const input = Array.from({length:2048}, (_, i) => i);
            const make = x => ({id:x, nested:{v:x+1}});
            make(0);
;

            const batch=input.map(make);
            checkEval([batch[0].nested.v,batch[512].nested.v,batch[2047].nested.v].join(','), "1,513,2048");
        

;__ce.end(undefined);
