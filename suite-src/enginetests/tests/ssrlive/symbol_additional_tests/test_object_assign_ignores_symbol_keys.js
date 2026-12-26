/*---
description: ssrlive/javascript symbol_additional_tests::test_object_assign_ignores_symbol_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let s = Symbol('k');
            let src = { a: 1 };
            src[s] = 2;
            let target = {};
            Object.assign(target, src);
            checkEval(JSON.stringify(target), "{\"a\":1}");
        

;__ce.end(undefined);
