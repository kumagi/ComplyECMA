/*---
description: ssrlive/javascript map_set_tests::test_set_clear
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set();
        set.add(1);
        set.add(2);
        set.clear();
        checkEval(set.size, "0");
    

;__ce.end(undefined);
