/*---
description: ssrlive/javascript symbol_additional_tests::test_json_stringify_ignores_symbol_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let s = Symbol('k');
            let o = {};
            o[s] = 1;
            checkEval(JSON.stringify(o), "{}");
        

;__ce.end(undefined);
