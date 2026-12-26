/*---
description: otto issue::Test_S7_9_A1
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var def;
            abc: for (var i = 0; i <= 0; i++) {
                for (var j = 0; j <= 1; j++) {
                    if (j === 0) {
                        continue abc;
                    } else {
                        def = true;
                    }
                }
            }
            checkEval([ def, i, j ], ",1,0");
        

;__ce.end(undefined);
