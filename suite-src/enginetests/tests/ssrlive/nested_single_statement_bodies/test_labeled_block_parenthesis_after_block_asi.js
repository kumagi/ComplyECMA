/*---
description: ssrlive/javascript nested_single_statement_bodies::test_labeled_block_parenthesis_after_block_asi
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function s8() {
            var out = [];
            outer: {
                try { out.push('B'); } finally { out.push('F'); }
            }
            (function(){ out.push('PAREN'); })();
            return out.join('|');
        }
        checkEval(s8(), "B|F|PAREN");
    

;__ce.end(undefined);
