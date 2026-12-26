/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_for_same_key_returns_same_symbol
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym1 = Symbol.for("test");
            let sym2 = Symbol.for("test");
            checkEval(sym1 === sym2, "true");
        

;__ce.end(undefined);
