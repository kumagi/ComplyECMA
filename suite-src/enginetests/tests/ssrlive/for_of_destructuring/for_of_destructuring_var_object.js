/*---
description: ssrlive/javascript for_of_destructuring::for_of_destructuring_var_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var values = [{x:1},{x:2}];
        for (var {x} of values) { }
        checkEval(x, "2");
    

;__ce.end(undefined);
