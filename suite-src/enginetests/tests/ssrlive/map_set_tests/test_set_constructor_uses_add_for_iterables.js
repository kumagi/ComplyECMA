/*---
description: ssrlive/javascript map_set_tests::test_set_constructor_uses_add_for_iterables
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const originalAdd = Set.prototype.add;
        let counter = 0;
        Set.prototype.add = function(value) {
          counter++;
          return originalAdd.call(this, value);
        };
        new Set([1, 2]);
        checkEval(counter, "2");
    

;__ce.end(undefined);
