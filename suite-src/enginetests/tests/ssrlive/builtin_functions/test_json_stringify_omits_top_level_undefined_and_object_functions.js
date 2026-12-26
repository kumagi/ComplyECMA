/*---
description: ssrlive/javascript builtin_functions::test_json_stringify_omits_top_level_undefined_and_object_functions
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(JSON.stringify(undefined) === undefined
              && JSON.stringify({ key() {} }) === "{}"
              && JSON.stringify([undefined, function() {}]) === "[null,null]", "true");
        

;__ce.end(undefined);
