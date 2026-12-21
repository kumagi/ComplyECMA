/*---
description: lumen tests::spread_copies_plain_data_without_sharing_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const src = {first: 1, second: 2, third: 3};
        const a = {...src};
        const b = {...src, first: 4};
        a.second = 8;
        delete src.third;
        const c = {...src, ...{second: 9}};
        checkEval([Object.keys(a), a.second, b.first, b.second, b.third, c.second, src.second].join(), "first,second,third,8,4,2,3,9,2");
    

;__ce.end(undefined);
