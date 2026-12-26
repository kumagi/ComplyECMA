/*---
description: ssrlive/javascript nested_single_statement_bodies::test_try_in_for_with_single_statement_bodies
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t3() {
            var out = [];
            for (var i = 0; i < 3; i++)
                try { 
                    if (i % 2 == 0)
                        out.push('E' + i);
                    else
                        throw 'odd';
                } catch (e) { out.push('C' + i); }
            return out.join(',');
        }
        checkEval(t3(), "E0,C1,E2");
    

;__ce.end(undefined);
