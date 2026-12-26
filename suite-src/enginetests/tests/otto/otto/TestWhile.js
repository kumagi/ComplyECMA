/*---
description: otto otto::TestWhile
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            limit = 4
            abc = 0
            while (limit) {
                abc = abc + 1
                limit = limit - 1
            }
            checkEval(abc, "4");
        

;__ce.end(undefined);
