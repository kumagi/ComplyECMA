/*---
description: ssrlive/javascript functions::test_simple_object_method_to_string_drives_computed_property_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let method = ({ a(){} }).a;
            let key = method.toString();
            checkEval(typeof ({ [method](){ } })[key] === "function", "true");
        

;__ce.end(undefined);
