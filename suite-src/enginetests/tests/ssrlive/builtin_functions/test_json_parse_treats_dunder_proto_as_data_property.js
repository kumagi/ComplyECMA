/*---
description: ssrlive/javascript builtin_functions::test_json_parse_treats_dunder_proto_as_data_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const value = JSON.parse('{"__proto__": [1, 2]}');
            checkEval(Object.getPrototypeOf(value) === Object.prototype
              && Array.isArray(value.__proto__)
              && value.__proto__.length === 2, "true");
        

;__ce.end(undefined);
