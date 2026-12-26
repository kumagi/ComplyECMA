/*---
description: ssrlive/javascript functions::test_function_constructor_coerces_body_via_tostring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let f = new Function({ toString() { return "return 1;"; } });
            checkEval(f() === 1, "true");
        

;__ce.end(undefined);
