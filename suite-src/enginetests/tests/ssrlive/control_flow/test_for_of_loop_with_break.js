/*---
description: ssrlive/javascript control_flow::test_for_of_loop_with_break
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let arr = [10, 20, 30, 40];
            let sum = 0;
            for (let x of arr) {
                if (x == 30) { break; }
                sum = sum + x;
            }
            checkEval(sum, "30");
        

;__ce.end(undefined);
