/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_try_break_outer
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function L1() {
            var out = [];
            outer:
            for (var i = 0; i < 3; i++)
                try { if (i == 1) break outer; out.push('I' + i); } finally { out.push('F' + i); }
            return out.join(',');
        }
        checkEval(L1(), "I0,F0,F1");
    

;__ce.end(undefined);
