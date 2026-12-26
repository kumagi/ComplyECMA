/*---
description: otto array::TestArray_unshift
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [];
            def = abc.unshift(0);
            ghi = [].concat(abc);
            jkl = abc.unshift(1,2,3,4);

            checkEval([ abc, def, ghi, jkl ].join(";"), "1,2,3,4,0;1;0;5");
        

;__ce.end(undefined);
