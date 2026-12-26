/*---
description: ssrlive/javascript nested_destructuring::combined_nested_defaults
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        // nested array within object; defaults for elements but no default for the whole array
        let {p: [a = 1, b = 2]} = {p: [undefined]};
        checkEval(a + b, "3");
    

;__ce.end(undefined);
