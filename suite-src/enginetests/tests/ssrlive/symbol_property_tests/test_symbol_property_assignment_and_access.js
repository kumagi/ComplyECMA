/*---
description: ssrlive/javascript symbol_property_tests::test_symbol_property_assignment_and_access
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym = Symbol("test");
            let obj = {};
            obj[sym] = "symbol value";
            checkEval(obj[sym], "symbol value");
        

;__ce.end(undefined);
