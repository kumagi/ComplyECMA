/*---
description: otto otto::Test_assignmentEvaluationOrder
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = 0;
            ((abc = 1) & abc);
;

            var abc = 0;
            checkEval((abc & (abc = 1)), "0");
        

;__ce.end(undefined);
