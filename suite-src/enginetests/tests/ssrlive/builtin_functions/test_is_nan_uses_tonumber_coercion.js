/*---
description: ssrlive/javascript builtin_functions::test_is_nan_uses_tonumber_coercion
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let calls = 0;
            let value = {
                [Symbol.toPrimitive]() {
                    calls++;
                    return "NaN";
                }
            };
            checkEval(isNaN(value) && calls === 1, "true");
        

;__ce.end(undefined);
