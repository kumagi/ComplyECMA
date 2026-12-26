/*---
description: ssrlive/javascript promise_async_tests::test_executor_throw_non_error_not_immediate
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let after = 0;
        new Promise(function(resolve, reject) { throw 2; });
        after = 1;
        checkEval(after, "1");
    

;__ce.end(undefined);
