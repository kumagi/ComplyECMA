/*---
description: ssrlive/javascript nested_single_statement_bodies::test_try_catch_finally_single_statement_bodies_with_throw
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t2() {
            var out = [];
            try { throw 'boom'; }
            catch (e) { out.push('caught'); }
            finally { out.push('done'); }
            return out.join(',');
        }
        checkEval(t2(), "caught,done");
    

;__ce.end(undefined);
