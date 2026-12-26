/*---
description: otto runtime::TestParenthesizing
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = 1 + 2 * 3
            def = (1 + 2) * 3
            ghi = !(false || true)
            jkl = !false || true
;
checkEval(abc, "7");
checkEval(def, "9");
checkEval(ghi, "false");
checkEval(jkl, "true");

;__ce.end(undefined);
