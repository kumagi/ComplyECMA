/*---
description: ssrlive/javascript nested_single_statement_bodies::test_switch_try_inside_for_and_back_to_switch
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s4() {
            var out = [];
            for (var x = 0; x < 2; x++)
                switch (x) {
                    case 0: try { out.push('A' + x); } finally { out.push('F' + x); } break;
                    case 1: try { out.push('B' + x); } finally { out.push('G' + x); } break;
                }
            return out.join(',');
        }
        checkEval(s4(), "A0,F0,B1,G1");
    

;__ce.end(undefined);
