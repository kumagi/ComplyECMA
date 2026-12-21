/*---
description: lumen byte_search_handles_block_boundaries_and_unaligned_starts
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b) { if (a !== b) throw Error(a + ' !== ' + b); }

        const storage = new Uint8Array(104);
        storage[0] = storage[103] = 10;
        const view = storage.subarray(1, 103);
        for (const start of [0, 1, 5]) {
            for (const offset of [0, 15, 16, 31, 32, 33, 63, 64, 95, 96]) {
                const index = start + offset;
                view[index] = 10;
                eq(view.indexOf(10, start), index);
                eq(view.includes(10, start), true);
                eq(view.indexOf(10, index + 1), -1);
                view[index] = 0;
            }
        }
        view[32] = view[33] = view[64] = 10;
        eq(view.indexOf(10), 32);
        eq(view.indexOf(10, 33), 33);
        eq(view.indexOf(10, 34), 64);
    
checkEval('passed', "passed");

;__ce.end(undefined);
