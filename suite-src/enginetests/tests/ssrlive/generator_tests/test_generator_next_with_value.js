/*---
description: ssrlive/javascript generator_tests::test_generator_next_with_value
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            let x = yield 1;
            return x;
        }
        var g = gen();
        g.next();
        var r = g.next(123);
        checkEval(r.value, "123");
    

;__ce.end(undefined);
