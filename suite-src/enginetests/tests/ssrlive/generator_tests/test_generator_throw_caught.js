/*---
description: ssrlive/javascript generator_tests::test_generator_throw_caught
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function* gen() {
            try {
                yield 1;
            } catch (e) {
                return e;
            }
        }
        var g = gen();
        g.next();
        var r = g.throw(99);
        checkEval(r.value, "99");
    

;__ce.end(undefined);
