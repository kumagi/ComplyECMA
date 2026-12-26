/*---
description: ssrlive/javascript object_literals::test_object_to_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let obj = {a: 1, b: 2};
            checkEval(obj.toString(), "[object Object]");
        

;__ce.end(undefined);
