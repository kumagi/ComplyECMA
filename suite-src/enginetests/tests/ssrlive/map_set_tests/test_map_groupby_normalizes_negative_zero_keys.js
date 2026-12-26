/*---
description: ssrlive/javascript map_set_tests::test_map_groupby_normalizes_negative_zero_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const map = Map.groupBy([-0, 0], (value) => value);
        checkEval(map.size === 1 &&
        1 / Array.from(map.keys())[0] === Infinity &&
        map.get(0).length === 2, "true");
    

;__ce.end(undefined);
