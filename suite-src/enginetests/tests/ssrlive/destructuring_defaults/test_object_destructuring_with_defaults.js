/*---
description: ssrlive/javascript destructuring_defaults::test_object_destructuring_with_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let d = {};
        let { a = 3, b = 4 } = d;
        checkEval(a + b, "7");
    

;__ce.end(undefined);
