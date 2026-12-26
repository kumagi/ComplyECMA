/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_switch_try_return_finally_sideeffect
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s7() {
            var out = [];
            function inner() {
                try { return 'R' } finally { out.push('FIN'); }
            }
            var ret = inner();
            return [ret, out.join(',')].join('|');
        }
        checkEval(s7(), "R|FIN");
    

;__ce.end(undefined);
