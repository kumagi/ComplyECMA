/*---
description: ssrlive/javascript nested_destructuring::nested_object_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        // nested object destructuring without defaults on intermediate nodes
        let {a: {b: {c = 42}}} = {a: {b: {}}};
        checkEval(c, "42");
    

;__ce.end(undefined);
