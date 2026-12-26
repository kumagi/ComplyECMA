/*---
description: otto otto::Test_delete
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            delete 42;
;

            var abc = delete $_undefined_$;
            abc = abc && delete ($_undefined_$);
            checkEval(abc, "true");
        

            var abc = {
                get def() {
                    throw "Test_delete: delete should not trigger get()"
                }
            };
            checkEval(delete abc.def, "true");
        

;__ce.end(undefined);
