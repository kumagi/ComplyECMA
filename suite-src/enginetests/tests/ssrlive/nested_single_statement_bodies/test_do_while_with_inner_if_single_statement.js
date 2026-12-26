/*---
description: ssrlive/javascript nested_single_statement_bodies::test_do_while_with_inner_if_single_statement
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var out = [];
            var i = 0;
            do
                if (i % 2 == 0)
                    out.push(i);
                else
                    out.push(-i);
            while (++i < 4);
            return out.join(',');
        }
        checkEval(f(), "0,-1,2,-3");
    

;__ce.end(undefined);
