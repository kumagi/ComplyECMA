/*---
description: ssrlive/javascript functions::test_tail_call_does_not_bypass_active_try_catch
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/

            "use strict";
            function fail() {
                throw new Error("boom");
            }
            function guarded() {
                try {
                    return fail();
                } catch (e) {
                    return "caught:" + e.message;
                }
            }
            checkEval(guarded(), "caught:boom");
        

;__ce.end(undefined);
