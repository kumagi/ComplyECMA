/*---
description: ssrlive/javascript destructuring_defaults::test_array_destructuring_with_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let d = [];
        let [ a = 2, b = 5 ] = d;
        checkEval(a * b, "10");
    

;__ce.end(undefined);
