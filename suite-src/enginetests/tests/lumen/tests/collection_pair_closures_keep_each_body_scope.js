/*---
description: lumen tests::collection_pair_closures_keep_each_body_scope
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const getters = [];
        const map = new Map([['a', 3], ['b', 8]]);
        for (const [key, value] of map.entries()) {
            let count = 0;
            getters.push(() => key + (value + count++));
        }
        for (const [key, value] of map.entries()) {
            const key = 'shadow';
            getters.push(() => key + value);
        }
        checkEval([getters[0](), getters[1](), getters[0](), getters[2](), getters[3]()].join(), "a3,b8,a4,shadow3,shadow8");
    

;__ce.end(undefined);
