/*---
description: ssrlive/javascript functions::test_tail_call_with_shadowed_eval_identifier_reuses_frame
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var callCount = 0;
            (function() {
                function f(n) {
                    "use strict";
                    if (n === 0) {
                        callCount += 1;
                        return;
                    }
                    return eval(n - 1);
                }
                var eval = f;
                f(5000);
            })();
            checkEval(callCount === 1, "true");
        

;__ce.end(undefined);
