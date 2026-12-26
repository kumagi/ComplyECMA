/*---
description: ssrlive/javascript map_set_tests::test_map_has
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map();
        map.set("key", "value");
        checkEval(map.has("key"), "true");
    

;__ce.end(undefined);
