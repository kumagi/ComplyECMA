/*---
description: ssrlive/javascript nested_single_statement_bodies::test_nested_for_single_statement_bodies
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var a = [];
            for (var i = 0; i < 2; i++)
                for (var j = 0; j < 2; j++)
                    a.push(i * 2 + j);
            return a.join(',');
        }
        checkEval(f(), "0,1,2,3");
    

;__ce.end(undefined);
