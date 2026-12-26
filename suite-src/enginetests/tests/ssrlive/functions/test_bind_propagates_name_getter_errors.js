/*---
description: ssrlive/javascript functions::test_bind_propagates_name_getter_errors
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function target() {}
            Object.defineProperty(target, "name", {
                get() { throw 42; }
            });
            let threw = false;
            try {
                target.bind(null);
            } catch (e) {
                threw = e === 42;
            }
            checkEval(threw, "true");
        

;__ce.end(undefined);
