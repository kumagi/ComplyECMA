/*---
description: ssrlive/javascript nested_single_statement_bodies::test_deep_try_for_do_while_combo
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t5() {
            var out = [];
            try {
                for (var i = 0; i < 3; i++)
                    do
                        if (i == 1) out.push('ONE'); else out.push('N' + i);
                    while (false);
            } catch (e) {
                out.push('CATCH');
            } finally {
                out.push('FIN');
            }
            return out.join('|');
        }
        checkEval(t5(), "N0|ONE|N2|FIN");
    

;__ce.end(undefined);
