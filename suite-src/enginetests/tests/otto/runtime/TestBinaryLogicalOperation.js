/*---
description: otto runtime::TestBinaryLogicalOperation
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = true
            def = false
            ghi = false
            jkl = false
            result = abc && def || ghi && jkl
;

            abc = true
            def = true
            ghi = false
            jkl = false
            checkEval(result = abc && def || ghi && jkl, "true");
        

;__ce.end(undefined);
