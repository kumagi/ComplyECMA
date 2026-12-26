/*---
description: ssrlive/javascript generator_tests::test_generator_function_syntax
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            yield 1;
            yield 2;
            return 3;
        }
        checkEval(typeof gen, "function");
    

;__ce.end(undefined);
