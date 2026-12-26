/*---
description: ssrlive/javascript functions::test_named_evaluation_sets_name_flags
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var xFn;
            xFn = function () {};
            var d = Object.getOwnPropertyDescriptor(xFn, 'name');
            checkEval([d.value === "xFn", d.writable, d.enumerable, d.configurable].toString(), "true,false,false,true");
        

;__ce.end(undefined);
