/*---
description: ssrlive/javascript map_set_tests::test_map_size
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map();
        map.set("a", 1);
        map.set("b", 2);
        checkEval(map.size, "2");
    

;__ce.end(undefined);
