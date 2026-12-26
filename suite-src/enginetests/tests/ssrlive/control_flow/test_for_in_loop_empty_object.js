/*---
description: ssrlive/javascript control_flow::test_for_in_loop_empty_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {};
            let count = 0;
            for (let key in obj) {
                count = count + 1;
            }
            checkEval(count, "0");
        

;__ce.end(undefined);
