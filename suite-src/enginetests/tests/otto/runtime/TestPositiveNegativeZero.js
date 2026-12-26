/*---
description: otto runtime::TestPositiveNegativeZero
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
1/0
;
checkEval(1/-0, "-Infinity");

            abc = -0
            checkEval(1/abc, "-Infinity");
        

;__ce.end(undefined);
