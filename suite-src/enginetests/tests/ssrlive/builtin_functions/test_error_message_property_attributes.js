/*---
description: ssrlive/javascript builtin_functions::test_error_message_property_attributes
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let desc = Object.getOwnPropertyDescriptor(new Error("boom"), "message");
            let empty = new Error();
            checkEval(desc.value === "boom" &&
            desc.writable === true &&
            desc.enumerable === false &&
            desc.configurable === true &&
            !empty.hasOwnProperty("message") &&
            empty.message === Error.prototype.message, "true");
        

;__ce.end(undefined);
