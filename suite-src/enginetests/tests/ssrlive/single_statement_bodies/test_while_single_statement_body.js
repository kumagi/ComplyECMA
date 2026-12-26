/*---
description: ssrlive/javascript single_statement_bodies::test_while_single_statement_body
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var sum = 0;
            var i = 0;
            while (i < 4) sum += i++;
            return sum;
        }
        checkEval(f(), "6");
    

;__ce.end(undefined);
