/*---
description: ssrlive/javascript map_set_tests::test_map_clear
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map();
        map.set("a", 1);
        map.set("b", 2);
        map.clear();
        checkEval(map.size, "0");
    

;__ce.end(undefined);
