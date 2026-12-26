/*---
description: otto otto::TestIf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = undefined;
            def = undefined;
            if (true) abc = 1
            else abc = 2;
            if (false) {
                def = 3;
            }
            else def = 4;

            [ abc, def ];
;

            if (1) {
                abc = 1;
            }
            else {
                abc = 0;
            }
            checkEval(abc, "1");
        

            if (0) {
                abc = 1;
            }
            else {
                abc = 0;
            }
            checkEval(abc, "0");
        

            abc = 0;
            if (0) {
                abc = 1;
            }
            checkEval(abc, "0");
        

            abc = 0;
            if (abc) {
                abc = 1;
            }
            checkEval(abc, "0");
        

;__ce.end(undefined);
