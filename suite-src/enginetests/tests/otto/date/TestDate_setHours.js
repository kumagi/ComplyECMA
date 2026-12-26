/*---
description: otto date::TestDate_setHours
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setHours(6, 8, 10, 12);

            def.setHours(6);
            def.setMinutes(8);
            def.setSeconds(10);
            def.setMilliseconds(12);

            abc.valueOf() === def.valueOf();
;

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setUTCHours(6, 8, 10, 12);

            def.setUTCHours(6);
            def.setUTCMinutes(8);
            def.setUTCSeconds(10);
            def.setUTCMilliseconds(12);

            checkEval(abc.valueOf() === def.valueOf(), "true");
        
checkEval(Date.prototype.setHours.length, "4");
checkEval(Date.prototype.setUTCHours.length, "4");

;__ce.end(undefined);
