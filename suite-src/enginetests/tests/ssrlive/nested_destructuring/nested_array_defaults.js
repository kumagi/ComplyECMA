/*---
description: ssrlive/javascript nested_destructuring::nested_array_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let [[a = 7]] = [[undefined]];
        checkEval(a, "7");
    

;__ce.end(undefined);
