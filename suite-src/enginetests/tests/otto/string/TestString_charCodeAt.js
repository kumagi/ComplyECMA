/*---
description: otto string::TestString_charCodeAt
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = "xyzzy".charCodeAt(0)
            def = "xyzzy".charCodeAt(11)
;
checkEval(abc, "120");
checkEval(def, "NaN");

;__ce.end(undefined);
