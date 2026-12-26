/*---
description: ssrlive/javascript control_flow::test_for_in_loop_array
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let arr = [10, 20, 30];
            let sum = 0;
            for (let key in arr) {
                sum += arr[key];
            }
            checkEval(sum, "60");
        

;__ce.end(undefined);
