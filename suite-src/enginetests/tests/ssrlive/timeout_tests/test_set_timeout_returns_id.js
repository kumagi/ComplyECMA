/*---
description: ssrlive/javascript timeout_tests::test_set_timeout_returns_id
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let id = setTimeout(() => {}, 0);
            checkEval(typeof id === "number" && id >= 0, "true");
        

;__ce.end(undefined);
