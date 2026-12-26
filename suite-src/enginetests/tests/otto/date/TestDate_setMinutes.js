/*---
description: otto date::TestDate_setMinutes
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setMinutes(8, 10, 12);

            def.setMinutes(8);
            def.setSeconds(10);
            def.setMilliseconds(12);

            abc.valueOf() === def.valueOf();
;

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setUTCMinutes(8, 10, 12);

            def.setUTCMinutes(8);
            def.setUTCSeconds(10);
            def.setUTCMilliseconds(12);

            checkEval(abc.valueOf() === def.valueOf(), "true");
        
checkEval(Date.prototype.setMinutes.length, "3");
checkEval(Date.prototype.setUTCMinutes.length, "3");

;__ce.end(undefined);
