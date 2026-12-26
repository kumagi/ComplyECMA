/*---
description: ssrlive/javascript generator_tests::test_generator_next
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            yield 42;
        }
        var g = gen();
        var result = g.next();
        checkEval(result.value, "42");
    

;__ce.end(undefined);
