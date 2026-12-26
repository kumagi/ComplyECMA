/*---
description: ssrlive/javascript control_flow::test_for_in_loop_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {a: 1, b: 2, c: 3};
            let sum = 0;
            for (let key in obj) {
                sum = sum + obj[key];
            }
            checkEval(sum, "6");
        

;__ce.end(undefined);
