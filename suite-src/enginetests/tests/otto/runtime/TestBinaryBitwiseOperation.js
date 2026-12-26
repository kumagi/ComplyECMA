/*---
description: otto runtime::TestBinaryBitwiseOperation
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = 1 & 2;
            def = 1 & 3;
            ghi = 1 | 3;
            jkl = 1 ^ 2;
            mno = 1 ^ 3;
            checkEval([ abc, def, ghi, jkl, mno ], "0,1,3,3,2");
        

;__ce.end(undefined);
