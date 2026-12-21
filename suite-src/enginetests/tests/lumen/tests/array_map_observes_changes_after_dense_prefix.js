/*---
description: lumen tests::array_map_observes_changes_after_dense_prefix
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const a = [1, 2, 3, 4, 5];
            Object.setPrototypeOf(a, { 3: 40 });
            const b = Array.prototype.map.call(a, (v, k, src) => {
                if (k === 0) {
                    delete src[1];
                    Object.defineProperty(src, 2, { get() { return 30 } });
                    delete src[3];
                    src[4] = 50;
                }
                return { v };
            });
            checkEval([b.length, b[0].v, 1 in b, b[2].v, b[3].v, b[4].v].join(','), "5,1,false,30,40,50");
        

;__ce.end(undefined);
