/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_for_with_non_string_key
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym1 = Symbol.for(123);
            let sym2 = Symbol.for("123");
            checkEval(sym1 === sym2, "true");
        

;__ce.end(undefined);
