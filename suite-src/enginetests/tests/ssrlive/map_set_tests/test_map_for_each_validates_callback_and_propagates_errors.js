/*---
description: ssrlive/javascript map_set_tests::test_map_for_each_validates_callback_and_propagates_errors
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const map = new Map([[1, 2]]);
        let invalidRejected = false;
        try {
          map.forEach({});
        } catch (err) {
          invalidRejected = err instanceof TypeError;
        }

        let abruptRejected = false;
        try {
          map.forEach(function() { throw new Error("boom"); });
        } catch (err) {
          abruptRejected = err instanceof Error;
        }

        checkEval(invalidRejected && abruptRejected, "true");
    

;__ce.end(undefined);
