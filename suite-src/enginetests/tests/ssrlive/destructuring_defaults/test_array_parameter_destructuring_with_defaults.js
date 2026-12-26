/*---
description: ssrlive/javascript destructuring_defaults::test_array_parameter_destructuring_with_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f([a = 2, b = 5, c = 7] = []) {
            return a + b + c;
        }
        checkEval(f([10]), "22");
    

;__ce.end(undefined);
