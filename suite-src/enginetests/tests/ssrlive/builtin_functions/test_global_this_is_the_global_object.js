/*---
description: ssrlive/javascript builtin_functions::test_global_this_is_the_global_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var marker = {};
            let desc = Object.getOwnPropertyDescriptor(this, "globalThis");
            checkEval(globalThis === this &&
            globalThis.globalThis === globalThis &&
            globalThis.marker === marker &&
            desc.enumerable === false &&
            desc.writable === true &&
            desc.configurable === true, "true");
        

;__ce.end(undefined);
