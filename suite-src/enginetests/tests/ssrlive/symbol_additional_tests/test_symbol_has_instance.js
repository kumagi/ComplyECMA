/*---
description: ssrlive/javascript symbol_additional_tests::test_symbol_has_instance
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            // Symbol.hasInstance exists and custom handler can control instanceof
            checkEval((typeof Symbol.hasInstance === 'symbol') && (function(){
                let F = {};
                F[Symbol.hasInstance] = function(obj) { return true; };
                return 1 instanceof F;
            })(), "true");
        

;__ce.end(undefined);
