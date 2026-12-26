/*---
description: ssrlive/javascript map_set_tests::test_set_values
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set();
        set.add(1);
        set.add(2);
        let vals = [];
        for (let x of set.values()) vals.push(x);
        checkEval(JSON.stringify(vals.length), "2");
    

;__ce.end(undefined);
