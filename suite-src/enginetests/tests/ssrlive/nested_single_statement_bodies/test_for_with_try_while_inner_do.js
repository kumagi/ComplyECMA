/*---
description: ssrlive/javascript nested_single_statement_bodies::test_for_with_try_while_inner_do
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t6() {
            var out = [];
            for (var x = 0; x < 2; x++)
                try {
                    var i = 0;
                    while (i < 2) 
                        do out.push('V' + x + '-' + i); while (++i < 2);
                } catch (e) { out.push('ERR'); }
            return out.join(',');
        }
        checkEval(t6(), "V0-0,V0-1,V1-0,V1-1");
    

;__ce.end(undefined);
