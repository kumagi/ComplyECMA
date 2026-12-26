/*---
description: ssrlive/javascript control_flow::test_for_in_loop_array_length
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let arr = [1, 2];
            let count = 0;
            for (var key in arr) {
                count = count + 1;
            }
            checkEval(count, "2");
        

;__ce.end(undefined);
