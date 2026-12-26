/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_for_different_keys_different_symbols
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym1 = Symbol.for("test1");
            let sym2 = Symbol.for("test2");
            checkEval(sym1 !== sym2, "true");
        

;__ce.end(undefined);
