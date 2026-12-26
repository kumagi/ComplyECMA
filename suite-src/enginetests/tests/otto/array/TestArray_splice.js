/*---
description: otto array::TestArray_splice
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [0, 1, 2];
            def = abc.splice(1, 2, 3, 4, 5);
            ghi = [].concat(abc);
            jkl = ghi.splice(17, 21, 7, 8, 9);
            mno = [].concat(abc);
            pqr = mno.splice(2);
            checkEval([ abc, def, ghi, jkl, mno, pqr ].join(";"), "0,3,4,5;1,2;0,3,4,5,7,8,9;;0,3;4,5");
        

;__ce.end(undefined);
