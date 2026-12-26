/*---
description: ssrlive/javascript builtin_functions::test_is_finite_uses_tonumber_coercion
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let calls = 0;
            let value = {
                [Symbol.toPrimitive]() {
                    calls++;
                    return "42";
                }
            };
            checkEval(isFinite(value) && calls === 1, "true");
        

;__ce.end(undefined);
