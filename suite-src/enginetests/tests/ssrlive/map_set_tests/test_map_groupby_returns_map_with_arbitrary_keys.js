/*---
description: ssrlive/javascript map_set_tests::test_map_groupby_returns_map_with_arbitrary_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const obj = { toString() { return "nope"; } };
        const map = Map.groupBy([1, "1", obj], (value) => value);
        checkEval(map instanceof Map &&
        map.size === 3 &&
        map.get(1).length === 1 &&
        map.get("1").length === 1 &&
        map.get(obj).length === 1, "true");
    

;__ce.end(undefined);
