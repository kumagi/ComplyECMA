/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_try_in_case_throw_and_fallthrough
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s2() {
            var out = [];
            switch (0) {
                case 0:
                    try { throw 'err'; } catch (e) { out.push('C'); }
                    // fallthrough
                case 1:
                    out.push('D');
                    break;
            }
            return out.join(',');
        }
        checkEval(s2(), "C,D");
    

;__ce.end(undefined);
