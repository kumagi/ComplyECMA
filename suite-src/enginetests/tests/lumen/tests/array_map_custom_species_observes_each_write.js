/*---
description: lumen tests::array_map_custom_species_observes_each_write
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const a = [1, 2, 3];
            const out = {};
            a.constructor = { [Symbol.species]: function() { return out } };
            const b = a.map((v, k) => k ? out[k - 1] + v : v);
            checkEval([b === out, b[0], b[1], b[2]].join(','), "true,1,3,6");
        

;__ce.end(undefined);
