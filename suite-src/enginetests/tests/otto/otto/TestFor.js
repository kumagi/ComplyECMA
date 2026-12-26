/*---
description: otto otto::TestFor
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = 7;
            for (i = 0; i < 3; i += 1) {
                abc += 1;
            }
            abc;
;

            abc = 7;
            for (i = 0; i < 3; i += 1) {
                abc += 1;
                if (i == 1) {
                    break;
                }
            }
            checkEval(abc, "9");
        

            abc = 7;
            for (i = 0; i < 3; i += 1) {
                if (i == 2) {
                    continue;
                }
                abc += 1;
            }
            checkEval(abc, "9");
        

            abc = 0;
            for (;;) {
                abc += 1;
                if (abc == 3)
                    break;
            }
            checkEval(abc, "3");
        

            for (abc = 0; ;) {
                abc += 1;
                if (abc == 3)
                    break;
            }
            checkEval(abc, "3");
        

            for (abc = 0; ; abc += 1) {
                abc += 1;
                if (abc == 3)
                    break;
            }
            checkEval(abc, "3");
        

;__ce.end(undefined);
