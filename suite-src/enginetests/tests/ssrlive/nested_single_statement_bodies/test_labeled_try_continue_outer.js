/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_try_continue_outer
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function L2() {
            var out = [];
            outer:
            for (var i = 0; i < 3; i++)
                try { if (i == 0) { continue outer; } out.push('I' + i); } finally { out.push('F' + i); }
            return out.join('|');
        }
        checkEval(L2(), "F0|I1|F1|I2|F2");
    

;__ce.end(undefined);
