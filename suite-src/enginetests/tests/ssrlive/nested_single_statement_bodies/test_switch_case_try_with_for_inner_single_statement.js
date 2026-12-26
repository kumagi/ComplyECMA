/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_case_try_with_for_inner_single_statement
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s3() {
            var out = [];
            switch (0) {
                case 0:
                    try { for (var i = 0; i < 2; i++) out.push('F' + i); } catch (e) { out.push('E'); }
                    break;
            }
            return out.join(',');
        }
        checkEval(s3(), "F0,F1");
    

;__ce.end(undefined);
