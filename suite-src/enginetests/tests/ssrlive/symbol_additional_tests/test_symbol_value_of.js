/*---
description: ssrlive/javascript symbol_additional_tests::test_symbol_value_of
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let s = Symbol('k');
            checkEval(s.valueOf() === s, "true");
        

;__ce.end(undefined);
