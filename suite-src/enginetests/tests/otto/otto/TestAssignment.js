/*---
description: otto otto::TestAssignment
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = 1;
            abc;
;

            abc += 2;
            checkEval(abc, "3");
        

;__ce.end(undefined);
