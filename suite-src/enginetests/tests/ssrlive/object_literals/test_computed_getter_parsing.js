/*---
description: ssrlive/javascript object_literals::test_computed_getter_parsing
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function CustomError() {}
            let obj = { get [Symbol.toPrimitive]() { return 42; } };
            checkEval(42, "42");
        

;__ce.end(undefined);
