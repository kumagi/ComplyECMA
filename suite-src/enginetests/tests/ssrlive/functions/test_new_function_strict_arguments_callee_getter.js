/*---
description: ssrlive/javascript functions::test_new_function_strict_arguments_callee_getter
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let f = new Function('return (function(){ "use strict"; return Object.getOwnPropertyDescriptor(arguments, "callee").get; })()');
            checkEval(typeof f() === "function", "true");
        

;__ce.end(undefined);
