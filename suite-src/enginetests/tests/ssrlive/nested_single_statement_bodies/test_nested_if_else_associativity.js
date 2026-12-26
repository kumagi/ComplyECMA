/*---
description: ssrlive/javascript nested_single_statement_bodies::test_nested_if_else_associativity
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f(a, b) {
            var out = '';
            if (a)
                if (b)
                    out = 'both';
                else
                    out = 'a_not_b';
            else
                out = 'not_a';
            return out;
        }
        checkEval([f(true, true), f(true, false), f(false, false)].join(','), "both,a_not_b,not_a");
    

;__ce.end(undefined);
