/*---
description: ssrlive/javascript nested_single_statement_bodies::test_try_catch_finally_single_statement_bodies_no_throw
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t1() {
            var out = [];
            try { out.push('T1'); }
            finally { out.push('F1'); }
            return out.join(',');
        }
        checkEval(t1(), "T1,F1");
    

;__ce.end(undefined);
