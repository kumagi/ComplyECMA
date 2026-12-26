/*---
description: ssrlive/javascript nested_single_statement_bodies::test_complex_nested_chain
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function h() {
            var out = [];
            var i = 0;
            // A chained combination: if -> do -> for -> if (all single-statement bodies)
            if (true)
                do
                    for (var j = 0; j < 2; j++)
                        if (j == 0)
                            out.push(i + '-' + j);
                        else
                            out.push((i + j) + 'X');
                while (++i < 2);
            return out.join(':');
        }
        checkEval(h(), "0-0:1X:1-0:2X");
    

;__ce.end(undefined);
