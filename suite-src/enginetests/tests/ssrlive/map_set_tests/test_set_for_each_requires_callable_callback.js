/*---
description: ssrlive/javascript map_set_tests::test_set_for_each_requires_callable_callback
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const set = new Set([1]);
        checkEval([undefined, null, true, 1, "x", Symbol("x")].every(value => {
          try {
            set.forEach(value);
            return false;
          } catch (err) {
            return err instanceof TypeError;
          }
        }), "true");
    

;__ce.end(undefined);
