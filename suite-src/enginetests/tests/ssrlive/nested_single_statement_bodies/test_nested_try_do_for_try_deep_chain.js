/*---
description: ssrlive/javascript nested_single_statement_bodies::test_nested_try_do_for_try_deep_chain
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t7() {
            var out = [];
            try {
                do
                    for (var i = 0; i < 3; i++)
                        try { if (i % 2 == 0) out.push('P' + i); else throw 'odd'; } catch (e) { out.push('Q' + i); }
                while (false);
            } finally { out.push('END'); }
            return out.join(';');
        }
        checkEval(t7(), "P0;Q1;P2;END");
    

;__ce.end(undefined);
