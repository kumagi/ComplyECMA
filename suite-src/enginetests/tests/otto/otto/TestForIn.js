/*---
description: otto otto::TestForIn
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc;
            for (property in { a: 1 }) {
                abc = property;
            }
            abc;
;

            var ghi;
            for (property in new String("xyzzy")) {
                ghi = property;
            }
            checkEval(ghi, "4");
        

;__ce.end(undefined);
