/*---
description: ssrlive/javascript single_statement_bodies::test_do_while_single_statement_body
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var i = 0;
            var x = [];
            do x.push(i++); while (i < 2);
            return x.join('-');
        }
        checkEval(f(), "0-1");
    

;__ce.end(undefined);
