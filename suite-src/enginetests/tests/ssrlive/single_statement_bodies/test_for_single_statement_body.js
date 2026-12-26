/*---
description: ssrlive/javascript single_statement_bodies::test_for_single_statement_body
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var a = [];
            for (var i = 0; i < 3; i++) a.push(i);
            return a.join(',');
        }
        checkEval(f(), "0,1,2");
    

;__ce.end(undefined);
