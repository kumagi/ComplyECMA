/*---
description: otto date::TestDate_setMonth
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setMonth(6, 8);

            def.setMonth(6);
            def.setDate(8);

            abc.valueOf() === def.valueOf();
;

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setUTCMonth(6, 8);

            def.setUTCMonth(6);
            def.setUTCDate(8);

            checkEval(abc.valueOf() === def.valueOf(), "true");
        
checkEval(Date.prototype.setMonth.length, "2");
checkEval(Date.prototype.setUTCMonth.length, "2");

;__ce.end(undefined);
