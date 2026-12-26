/*---
description: ssrlive/javascript control_flow::test_for_in_loop_with_break
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {a: 1, b: 2, c: 3};
            let count = 0;
            for (let key in obj) {
                if (count > 0) { break; }
                count = count + 1;
            }
            checkEval(count, "1");
        

;__ce.end(undefined);
