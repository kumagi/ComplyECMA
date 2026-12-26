/*---
description: otto string::TestString_charAt
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = "xyzzy".charAt(0)
            def = "xyzzy".charAt(11)
;
checkEval(abc, "x");
checkEval(def, "");

;__ce.end(undefined);
