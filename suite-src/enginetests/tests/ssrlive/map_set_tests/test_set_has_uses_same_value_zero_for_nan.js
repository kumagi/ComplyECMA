/*---
description: ssrlive/javascript map_set_tests::test_set_has_uses_same_value_zero_for_nan
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const set = new Set();
        set.add(NaN);
        checkEval(set.has(NaN), "true");
    

;__ce.end(undefined);
