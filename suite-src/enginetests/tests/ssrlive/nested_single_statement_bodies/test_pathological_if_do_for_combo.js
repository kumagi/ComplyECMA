/*---
description: ssrlive/javascript nested_single_statement_bodies::test_pathological_if_do_for_combo
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f() {
            var out = [];
            var i = 0;
            // do contains an if, each branch has a single-statement for-loop
            do
                if (i % 2 == 0)
                    for (var j = 0; j < 2; j++) out.push('E' + i + '-' + j);
                else
                    for (var j = 0; j < 2; j++) out.push('O' + i + '-' + j);
            while (++i < 3);
            return out.join(',');
        }
        checkEval(f(), "E0-0,E0-1,O1-0,O1-1,E2-0,E2-1");
    

;__ce.end(undefined);
