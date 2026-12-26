/*---
description: otto runtime::TestIn
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = "prototype" in Object;
            def = "xyzzy" in Object;
            checkEval([ abc, def ], "true,false");
        

;__ce.end(undefined);
