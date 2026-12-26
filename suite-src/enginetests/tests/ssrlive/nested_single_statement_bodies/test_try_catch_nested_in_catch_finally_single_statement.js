/*---
description: ssrlive/javascript nested_single_statement_bodies::test_try_catch_nested_in_catch_finally_single_statement
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function t4() {
            var out = [];
            try { throw 'x'; }
            catch (e) { try { out.push('inner'); } finally { out.push('innerfin'); } }
            finally { out.push('outerfin'); }
            return out.join(',');
        }
        checkEval(t4(), "inner,innerfin,outerfin");
    

;__ce.end(undefined);
