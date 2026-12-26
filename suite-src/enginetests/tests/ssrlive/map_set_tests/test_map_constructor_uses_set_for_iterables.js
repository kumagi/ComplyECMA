/*---
description: ssrlive/javascript map_set_tests::test_map_constructor_uses_set_for_iterables
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const originalSet = Map.prototype.set;
        let counter = 0;
        Map.prototype.set = function(key, value) {
          counter++;
          return originalSet.call(this, key, value);
        };
        new Map([["a", 1], ["b", 2]]);
        checkEval(counter === 2, "true");
    

;__ce.end(undefined);
