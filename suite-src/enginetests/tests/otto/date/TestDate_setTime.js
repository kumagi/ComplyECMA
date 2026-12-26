/*---
description: otto date::TestDate_setTime
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = new Date(1999, 6, 1);
            var def = new Date();
            def.setTime(abc.getTime());
            [ def, abc.valueOf() == def.valueOf() ];
;
checkEval(Date.prototype.setTime.length, "1");

;__ce.end(undefined);
