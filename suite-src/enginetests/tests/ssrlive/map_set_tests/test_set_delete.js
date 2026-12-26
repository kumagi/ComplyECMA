/*---
description: ssrlive/javascript map_set_tests::test_set_delete
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set();
        set.add("item");
        let deleted = set.delete("item");
        let has = set.has("item");
        checkEval(JSON.stringify([deleted, has]), "[true,false]");
    

;__ce.end(undefined);
