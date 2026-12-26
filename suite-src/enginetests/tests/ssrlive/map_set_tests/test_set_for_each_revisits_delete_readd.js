/*---
description: ssrlive/javascript map_set_tests::test_set_for_each_revisits_delete_readd
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const set = new Set([1, 2, 3]);
        const seen = [];
        set.forEach(function(value) {
          seen.push(value);
          if (value === 2) set.delete(1);
          if (value === 3) set.add(1);
        });
        checkEval(JSON.stringify(seen), "[1,2,3,1]");
    

;__ce.end(undefined);
