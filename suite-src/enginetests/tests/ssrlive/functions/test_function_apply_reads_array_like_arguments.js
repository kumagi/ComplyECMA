/*---
description: ssrlive/javascript functions::test_function_apply_reads_array_like_arguments
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function() {
                function f(a, b, c) {
                    return a + b + c;
                }
                return f.apply(null, arguments) === "abc";
            })("a", "b", "c"), "true");
        

;__ce.end(undefined);
