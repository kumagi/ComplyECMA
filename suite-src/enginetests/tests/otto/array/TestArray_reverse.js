/*---
description: otto array::TestArray_reverse
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = [0,1,2,3].reverse();
            def = [0,1,2].reverse();

            checkEval([ abc, def ], "3,2,1,0,2,1,0");
        

;__ce.end(undefined);
