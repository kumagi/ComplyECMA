/*---
description: otto issue::Test_7_3_10
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            eval("var \u0061\u0062\u0063 = 3.14159;");
            abc;
;

            abc = undefined;
            eval("var \\u0061\\u0062\\u0063 = 3.14159;");
            checkEval(abc, "3.14159");
        

;__ce.end(undefined);
