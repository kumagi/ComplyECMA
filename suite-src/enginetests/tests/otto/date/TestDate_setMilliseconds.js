/*---
description: otto date::TestDate_setMilliseconds
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date();
            def = abc.setMilliseconds();
            checkEval([ abc, def ], "Invalid Date,NaN");
        

;__ce.end(undefined);
