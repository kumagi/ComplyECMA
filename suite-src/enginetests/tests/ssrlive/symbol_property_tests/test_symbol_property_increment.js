/*---
description: ssrlive/javascript symbol_property_tests::test_symbol_property_increment
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym = Symbol("test");
            let obj = {};
            obj[sym] = 5;
            obj[sym]++;
            checkEval(obj[sym], "6");
        

;__ce.end(undefined);
