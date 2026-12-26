/*---
description: ssrlive/javascript reflect_apply_construct_tests::test_reflect_apply_with_native_function
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        // Use Reflect.apply to call a global function (String) as a function
        // String() converts its argument to string; passing 123 should return "123"
        let res = Reflect.apply(String, undefined, [123]);
        checkEval(res, "123");
    

;__ce.end(undefined);
