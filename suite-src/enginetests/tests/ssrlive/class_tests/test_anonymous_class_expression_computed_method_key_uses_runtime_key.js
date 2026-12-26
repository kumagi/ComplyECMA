/*---
description: ssrlive/javascript class_tests::test_anonymous_class_expression_computed_method_key_uses_runtime_key
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(Object.getOwnPropertyNames((class { ["g"]() {} }).prototype)[1] === "g", "true");
        

;__ce.end(undefined);
