/*---
description: ssrlive/javascript functions::test_arguments_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function sum() {
                let total = 0;
                for (let i = 0; i < arguments.length; i++) {
                    total += arguments[i];
                }
                return total;
            }
            checkEval(sum(1, 2, 3, 4, 5), "15");
        

;__ce.end(undefined);
