/*---
description: otto date::TestDate_setSeconds
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setSeconds(10, 12);

            def.setSeconds(10);
            def.setMilliseconds(12);

            abc.valueOf() === def.valueOf();
;

            abc = new Date(1980, 10);
            def = new Date(abc);

            abc.setUTCSeconds(10, 12);

            def.setUTCSeconds(10);
            def.setUTCMilliseconds(12);

            checkEval(abc.valueOf() === def.valueOf(), "true");
        
checkEval(Date.prototype.setSeconds.length, "2");
checkEval(Date.prototype.setUTCSeconds.length, "2");

;__ce.end(undefined);
