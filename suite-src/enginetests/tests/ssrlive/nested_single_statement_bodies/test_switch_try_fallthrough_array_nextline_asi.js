/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_try_fallthrough_array_nextline_asi
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s6() {
            var out = [];
            outer: {
                switch (0) {
                    case 0:
                        try { out.push('A') } finally { out.push('F') }
                    case 1:
                        out.push('B');
                        break;
                }
            }
            [0].forEach(function(x) { out.push('X' + x); });
            return out.join(',');
        }
        checkEval(s6(), "A,F,B,X0");
    

;__ce.end(undefined);
