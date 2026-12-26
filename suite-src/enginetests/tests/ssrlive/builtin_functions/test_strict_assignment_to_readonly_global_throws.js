/*---
description: ssrlive/javascript builtin_functions::test_strict_assignment_to_readonly_global_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let nanThrows = false;
            let undefinedThrows = false;
            try {
                eval("'use strict'; NaN = 12;");
            } catch (err) {
                nanThrows = err instanceof TypeError;
            }
            try {
                eval("'use strict'; undefined = 12;");
            } catch (err) {
                undefinedThrows = err instanceof TypeError;
            }
            checkEval(nanThrows && undefinedThrows, "true");
        

;__ce.end(undefined);
