/*---
description: otto runtime::TestEvaluationOrder
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = 0;
            checkEval(abc < (abc = 1) === true, "true");
        

;__ce.end(undefined);
