/*---
description: ssrlive/javascript generator_tests::test_generator_function_call
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            yield 42;
        }
        var g = gen();
        checkEval(typeof g, "object");
    

;__ce.end(undefined);
