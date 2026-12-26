/*---
description: otto runtime::TestTryCatchError
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc
            try {
                1()
            }
            catch (def) {
                abc = def
            }
            checkEval(abc, "TypeError: 1 is not a function");
        

;__ce.end(undefined);
