/*---
description: ssrlive/javascript functions::test_strict_arguments_thrower_is_reflectable_function_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let thrower = (function(){ "use strict"; return Object.getOwnPropertyDescriptor(arguments, "callee").get; })();
            let descs = Object.getOwnPropertyDescriptors(thrower);
            checkEval(descs.length.value === 0 &&
            descs.length.writable === false &&
            descs.name.value === "", "true");
        

;__ce.end(undefined);
