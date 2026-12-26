/*---
description: ssrlive/javascript object_literals::test_concise_method_parsing
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = { foo() { return 7; } };
            checkEval(obj.foo(), "7");
        

;__ce.end(undefined);
