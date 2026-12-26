/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_for_no_args_coerces_undefined
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var s = Symbol.for();
            checkEval(Symbol.keyFor(s), "undefined");
        

;__ce.end(undefined);
