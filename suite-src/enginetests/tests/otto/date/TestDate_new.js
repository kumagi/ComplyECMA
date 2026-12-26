/*---
description: otto date::TestDate_new
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([
                new Date(1899, 11).valueOf(),
                new Date(1899, 12).valueOf(),
                new Date(1900, 0).valueOf()
            ], "-2211638400000,-2208960000000,-2208960000000");
        

;__ce.end(undefined);
