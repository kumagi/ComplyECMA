/*---
description: ssrlive/javascript reflect_tests::test_array_index_accessor_descriptor_precedes_dense_element
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var calls = 0;
        var values = [1];
        Object.defineProperty(values, "0", {
            get: function() { return 5; },
            set: function(value) { calls = value; },
            enumerable: true,
            configurable: true
        });
        values[0] = 9;
        checkEval(values[0] + ":" + calls + ":" + Object.keys(values).join(","), "5:9:0");
    

;__ce.end(undefined);
