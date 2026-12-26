/*---
description: ssrlive/javascript functions::test_eval_strict_arguments_callee_descriptor
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let d = eval('(function(){ "use strict"; return Object.getOwnPropertyDescriptor(arguments, "callee"); })()');
            checkEval(d !== undefined &&
            typeof d.get === "function" &&
            d.enumerable === false &&
            d.configurable === false, "true");
        

;__ce.end(undefined);
