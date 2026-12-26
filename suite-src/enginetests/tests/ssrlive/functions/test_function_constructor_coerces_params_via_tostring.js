/*---
description: ssrlive/javascript functions::test_function_constructor_coerces_params_via_tostring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let param = { toString() { return "a1"; } };
            let f = new Function(param, "return a1;");
            checkEval(f(42) === 42, "true");
        

;__ce.end(undefined);
