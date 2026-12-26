/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_key_for_registered_symbol
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let sym = Symbol.for("myKey");
            checkEval(Symbol.keyFor(sym), "myKey");
        

;__ce.end(undefined);
