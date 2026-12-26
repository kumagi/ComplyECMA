/*---
description: otto otto::TestMember
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [ 0, 1, 2 ];
            def = {
                "abc": 0,
                "def": 1,
                "ghi": 2,
            };
            checkEval([ abc[2], def.abc, abc[1], def.def ], "2,0,1,1");
        

;__ce.end(undefined);
