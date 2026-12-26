/*---
description: ssrlive/javascript single_statement_bodies::test_if_single_statement_then_and_else
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f(v) {
            var out = 0;
            if (v) out = 1; else out = 2;
            return out;
        }
        checkEval([f(true), f(false)].join(','), "1,2");
    

;__ce.end(undefined);
