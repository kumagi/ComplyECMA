/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_try_in_case_no_throw
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s1() {
            var out = [];
            switch (0) {
                case 0:
                    try { out.push('X'); } catch (e) { out.push('C'); }
                    break;
                default:
                    out.push('D');
            }
            return out.join(',');
        }
        checkEval(s1(), "X");
    

;__ce.end(undefined);
