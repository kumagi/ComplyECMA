/*---
description: otto regexp::TestRegExpCopying
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = /xyzzy/i;
            def = RegExp(abc);
            abc.indicator = 1;
            checkEval([ abc.indicator, def.indicator ], "1,1");
        

;__ce.end(undefined);
