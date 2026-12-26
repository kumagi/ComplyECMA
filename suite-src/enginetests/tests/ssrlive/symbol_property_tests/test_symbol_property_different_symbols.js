/*---
description: ssrlive/javascript symbol_property_tests::test_symbol_property_different_symbols
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym1 = Symbol("test1");
            let sym2 = Symbol("test2");
            let obj = {};
            obj[sym1] = "value1";
            obj[sym2] = "value2";
            checkEval(obj[sym1] != obj[sym2], "true");
        

;__ce.end(undefined);
