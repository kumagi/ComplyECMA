/*---
description: ssrlive/javascript functions::test_named_function_expression
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            // Named Function Expressions (NFE).
            const factorial = function fac(n) {
                return n < 2 ? 1 : n * fac(n - 1);
            };

            checkEval(factorial(8), "40320");
        

;__ce.end(undefined);
