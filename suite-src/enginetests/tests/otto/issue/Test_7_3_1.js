/*---
description: otto issue::Test_7_3_1
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            eval("var test7_3_1\u2028abc = 66;");
            checkEval([ abc, typeof test7_3_1 ], "66,undefined");
        

;__ce.end(undefined);
