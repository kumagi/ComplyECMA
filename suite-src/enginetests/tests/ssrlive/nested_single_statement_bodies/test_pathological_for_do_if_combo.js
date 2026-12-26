/*---
description: ssrlive/javascript nested_single_statement_bodies::test_pathological_for_do_if_combo
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function g() {
            var out = [];
            // for body is a do-while whose body is a single-statement if
            for (var a = 0; a < 2; a++)
                do
                    if (a == 0)
                        out.push('F' + a);
                    else
                        out.push('T' + a);
                while (false);
            return out.join(',');
        }
        checkEval(g(), "F0,T1");
    

;__ce.end(undefined);
