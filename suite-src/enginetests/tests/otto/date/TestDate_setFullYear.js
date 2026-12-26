/*---
description: otto date::TestDate_setFullYear
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setFullYear(1981, 6, 8);

            def.setFullYear(1981);
            def.setMonth(6);
            def.setDate(8);

            abc.valueOf() === def.valueOf();
;

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setUTCFullYear(1981, 6, 8);

            def.setUTCFullYear(1981);
            def.setUTCMonth(6);
            def.setUTCDate(8);

            checkEval(abc.valueOf() === def.valueOf(), "true");
        
checkEval(Date.prototype.setFullYear.length, "3");
checkEval(Date.prototype.setUTCFullYear.length, "3");

;__ce.end(undefined);
