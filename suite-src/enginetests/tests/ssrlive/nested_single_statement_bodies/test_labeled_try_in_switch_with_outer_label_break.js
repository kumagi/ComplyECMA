/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_try_in_switch_with_outer_label_break
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s5() {
            var out = [];
            outer: {
                switch (0) {
                    case 0:
                        try { out.push('X'); break outer; } finally { out.push('F'); }
                    case 1:
                        out.push('Y');
                        break;
                }
                out.push('Z');
            }
            out.push('AFTER');
            return out.join(',');
        }
        checkEval(s5(), "X,F,AFTER");
    

;__ce.end(undefined);
