/*---
description: otto otto::TestConditional
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([ true ? false : true, true ? 1 : 0, false ? 3.14159 : "abc" ], "false,1,abc");
        

;__ce.end(undefined);
