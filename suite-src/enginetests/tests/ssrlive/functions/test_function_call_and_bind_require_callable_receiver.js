/*---
description: ssrlive/javascript functions::test_function_call_and_bind_require_callable_receiver
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let callThrows = false;
            let bindThrows = false;
            try {
                Function.prototype.call.call(undefined, {});
            } catch (e) {
                callThrows = e instanceof TypeError;
            }
            try {
                Function.prototype.bind.call(undefined, {});
            } catch (e) {
                bindThrows = e instanceof TypeError;
            }
            checkEval(callThrows && bindThrows, "true");
        

;__ce.end(undefined);
