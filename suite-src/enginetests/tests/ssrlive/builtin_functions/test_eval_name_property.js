/*---
description: ssrlive/javascript builtin_functions::test_eval_name_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let desc = Object.getOwnPropertyDescriptor(eval, "name");
            checkEval(desc.value === "eval" &&
            desc.writable === false &&
            desc.enumerable === false &&
            desc.configurable === true, "true");
        

;__ce.end(undefined);
