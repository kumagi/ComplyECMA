/*---
description: otto otto::TestDotMember
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = {
                ghi: 11,
            }
            abc.def = "Xyzzy"
            abc.null = "Nothing happens."
;
checkEval(abc.def, "Xyzzy");
checkEval(abc.null, "Nothing happens.");
checkEval(abc.ghi, "11");

            abc = {
                null: 11,
            }
;
abc.def
;
checkEval(abc.null, "11");
checkEval(abc.ghi, "undefined");

;__ce.end(undefined);
