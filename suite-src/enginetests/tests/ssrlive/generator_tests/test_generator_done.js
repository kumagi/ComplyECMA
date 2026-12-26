/*---
description: ssrlive/javascript generator_tests::test_generator_done
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            yield 42;
        }
        var g = gen();
        g.next(); // first call
        var result = g.next(); // second call should be done
        checkEval(result.done, "true");
    

;__ce.end(undefined);
