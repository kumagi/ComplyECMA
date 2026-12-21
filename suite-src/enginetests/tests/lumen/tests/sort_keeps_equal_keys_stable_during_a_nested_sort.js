/*---
description: lumen tests::sort_keeps_equal_keys_stable_during_a_nested_sort
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const records = [2, 1, 2, 1, 1].map((key, id) => ({ key, id }));
            let nested, calls = 0;
            const copy = records.toSorted((a, b) => {
                if (++calls === 4) {
                    nested = new Uint8Array([3, 1, 5, 2, 4]).sort((x, y) => (x & 1) - (y & 1));
                }
                return a.key - b.key;
            });
            checkEval([copy.map(x => x.id).join(''), records.map(x => x.id).join(''), nested.join('')].join('|'), "13402|01234|24315");
        

;__ce.end(undefined);
