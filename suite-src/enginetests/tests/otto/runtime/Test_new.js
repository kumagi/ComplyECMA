/*---
description: otto runtime::Test_new
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Boolean;
            def = new Boolean(1);
            checkEval([ abc, def ], "false,true");
        

;__ce.end(undefined);
