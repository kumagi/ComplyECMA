/*---
description: otto array::TestArray_shift
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [0, 1, 2];
            def = abc.shift();
            ghi = [].concat(abc);
            jkl = abc.shift();
            mno = [].concat(abc);
            pqr = abc.shift();
            stu = [].concat(abc);
            vwx = abc.shift();

            checkEval([ abc, def, ghi, jkl, mno, pqr, stu, vwx ].join(";"), ";0;1,2;1;2;2;;");
        

;__ce.end(undefined);
