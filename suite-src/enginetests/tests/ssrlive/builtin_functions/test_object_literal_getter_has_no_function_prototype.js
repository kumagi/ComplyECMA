/*---
description: ssrlive/javascript builtin_functions::test_object_literal_getter_has_no_function_prototype
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const getter = Object.getOwnPropertyDescriptor({ get value() {} }, "value").get;
            const prototypeBefore = Object.getOwnPropertyDescriptor(getter, "prototype");
            Object.defineProperty(getter, "prototype", {
              get() { throw "prototype getter called"; }
            });
            checkEval(prototypeBefore === undefined &&
              Object.getOwnPropertyDescriptor(getter, "prototype").get !== undefined, "true");
        

;__ce.end(undefined);
