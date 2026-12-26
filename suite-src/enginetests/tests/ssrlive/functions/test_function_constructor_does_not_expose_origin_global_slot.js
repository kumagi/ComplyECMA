/*---
description: ssrlive/javascript functions::test_function_constructor_does_not_expose_origin_global_slot
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(!Object.getOwnPropertyNames(Function).includes("__origin_global"), "true");
        

;__ce.end(undefined);
