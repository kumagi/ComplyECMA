/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_try_finally_fallthrough_no_break
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function S1() {
            var out = [];
            switch (0) {
                case 0:
                    try { out.push('A'); } finally { out.push('F'); }
                case 1:
                    out.push('B');
                    break;
            }
            return out.join(',');
        }
        checkEval(S1(), "A,F,B");
    

;__ce.end(undefined);
