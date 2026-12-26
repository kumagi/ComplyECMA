/*---
description: ssrlive/javascript object_literals::test_object_to_string_with_super_3
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var obj = { toString() { return 'obj -> ' + super.toString(); } };
            checkEval(obj.toString(), "obj -> [object Object]");
        

;__ce.end(undefined);
