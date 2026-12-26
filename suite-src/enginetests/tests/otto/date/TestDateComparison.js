/*---
description: otto date::TestDateComparison
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var now0 = Date.now();
            var now1 = (new Date()).toString();
            checkEval([ now0 === now1, Math.abs(now0 - Date.parse(now1)) <= 1000 ], "false,true");
        

;__ce.end(undefined);
