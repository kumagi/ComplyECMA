/*---
description: otto array::TestArray_pop
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [0,1];
            def = abc.pop();
            ghi = [].concat(abc);
            jkl = abc.pop();
            mno = [].concat(abc);
            pqr = abc.pop();

            checkEval([ abc, def, ghi, jkl, mno, pqr ].join(";"), ";1;0;0;;");
        

;__ce.end(undefined);
