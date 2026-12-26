/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_nested_block_break_and_finally
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function L3() {
            var out = [];
            outer: {
                inner: {
                    try { break outer; } finally { out.push('FIN'); }
                    out.push('NEVER');
                }
                out.push('AFTER_INNER');
            }
            out.push('AFTER_OUTER');
            return out.join(',');
        }
        checkEval(L3(), "FIN,AFTER_OUTER");
    

;__ce.end(undefined);
