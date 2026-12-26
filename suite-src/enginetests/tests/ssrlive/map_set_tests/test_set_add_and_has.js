/*---
description: ssrlive/javascript map_set_tests::test_set_add_and_has
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set();
        set.add("item1");
        set.add("item2");
        checkEval(set.has("item1"), "true");
    

;__ce.end(undefined);
