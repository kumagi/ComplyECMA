/*---
description: otto array::TestArray_push
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [0];
            def = abc.push(1);
            ghi = [].concat(abc);
            jkl = abc.push(2,3,4);

            checkEval([ abc, def, ghi, jkl ].join(";"), "0,1,2,3,4;2;0,1;5");
        

;__ce.end(undefined);
