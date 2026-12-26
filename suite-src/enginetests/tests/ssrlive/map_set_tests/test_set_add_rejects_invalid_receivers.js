/*---
description: ssrlive/javascript map_set_tests::test_set_add_rejects_invalid_receivers
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const values = [undefined, null, true, 1, "x", {}];
        checkEval(values.every(function(value) {
            try {
                Set.prototype.add.call(value, 1);
                return false;
            } catch (err) {
                return err instanceof TypeError;
            }
        }), "true");
    

;__ce.end(undefined);
