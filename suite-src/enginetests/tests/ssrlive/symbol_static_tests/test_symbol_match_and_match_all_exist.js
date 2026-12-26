/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_match_and_match_all_exist
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(typeof Symbol.match === "symbol" &&
            typeof Symbol.matchAll === "symbol", "true");
        

;__ce.end(undefined);
