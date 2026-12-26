/*---
description: ssrlive/javascript builtin_functions::test_function_prototype_tostring_throws_on_non_callable_receiver
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let threw = false;
            try {
              Function.prototype.toString.call({});
            } catch (e) {
              threw = e.name === "TypeError";
            }
            checkEval(threw, "true");
        

;__ce.end(undefined);
