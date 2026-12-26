/*---
description: ssrlive/javascript map_set_tests::test_map_set_and_get
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map();
        map.set("key1", "value1");
        map.set("key2", "value2");
        checkEval(map.get("key1"), "value1");
    

;__ce.end(undefined);
