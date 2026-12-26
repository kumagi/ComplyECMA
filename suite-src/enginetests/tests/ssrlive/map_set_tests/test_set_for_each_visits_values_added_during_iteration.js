/*---
description: ssrlive/javascript map_set_tests::test_set_for_each_visits_values_added_during_iteration
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const set = new Set([1]);
        const seen = [];
        set.forEach(function(value) {
          seen.push(value);
          if (value === 1) set.add(2);
          if (value === 2) set.add(3);
        });
        checkEval(JSON.stringify(seen), "[1,2,3]");
    

;__ce.end(undefined);
