/*---
description: ssrlive/javascript functions::test_function_call_inside_constructor_keeps_function_prototype
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function Outer() {
                return Function("return 1;");
            }
            let f = new Outer();
            checkEval(typeof f.apply === "function" &&
            typeof f.call === "function" &&
            f instanceof Function &&
            f() === 1, "true");
        

;__ce.end(undefined);
