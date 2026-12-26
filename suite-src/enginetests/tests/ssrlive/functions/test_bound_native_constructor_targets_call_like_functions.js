/*---
description: ssrlive/javascript functions::test_bound_native_constructor_targets_call_like_functions
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(Number.bind(null)(42) === 42 &&
            String.bind(null)("hello") === "hello" &&
            Boolean.bind(null)(true) === true &&
            Object.bind(null)(42) == 42 &&
            Array.bind(null)(3).length === 3 &&
            typeof Date.bind(null)(0, 0, 0) === "string" &&
            typeof Function.prototype.call.call(Date, null, 0, 0, 0) === "string" &&
            typeof Function.prototype.apply.call(Date, null, [0, 0, 0]) === "string", "true");
        

;__ce.end(undefined);
