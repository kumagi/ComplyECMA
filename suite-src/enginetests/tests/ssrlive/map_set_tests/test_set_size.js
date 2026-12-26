/*---
description: ssrlive/javascript map_set_tests::test_set_size
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set();
        set.add(1);
        set.add(2);
        set.add(2); // duplicate
        checkEval(set.size, "2");
    

;__ce.end(undefined);
